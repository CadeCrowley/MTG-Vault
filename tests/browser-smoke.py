"""Optional integration tests: python -m pip install playwright; python -m playwright install chromium.
Uses a routed test origin and real browser IndexedDB; no live MTG catalog or personal data.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,time,base64,hashlib,re
ROOT=Path(__file__).resolve().parents[1]
HTML=(ROOT/'MTG-Vault.html').read_text(encoding='utf8')
HASH=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(x.encode()).digest()).decode()+"'" for x in re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',HTML) if x.strip())
CSP="default-src 'none'; script-src 'self' "+HASH+"; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.scryfall.io https://scryfall.io; connect-src 'self' https://api.scryfall.com; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; worker-src 'self' blob:"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox'])
    context=b.new_context(viewport={'width':1536,'height':960});page=context.new_page();errors=[];page.set_default_timeout(10000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if 'Content Security Policy' in m.text and 'violates' in m.text else None)
    def route(r):
        url=r.request.url
        if url=='http://vault.test/':r.fulfill(status=200,content_type='text/html',body=HTML,headers={'Content-Security-Policy':CSP})
        elif url in ['http://vault.test/vault-core.js','http://vault.test/vault-i18n.js']:r.fulfill(status=200,content_type='text/javascript',body=(ROOT/url.rsplit('/',1)[1]).read_text(encoding='utf8'))
        else:r.abort()
    context.route('**/*',route);page.on('dialog',lambda d:d.accept());
    mock=os.environ.get('VAULT_MOCK_BROWSER')=='1'
    # Restricted environments can execute the UI with a transactional storage double.
    # Normal execution uses real IndexedDB and CSP on the routed origin.
    def reload_app():
        global page
        if not mock:
            if page.url=='http://vault.test/':page.reload()
            else:page.goto('http://vault.test/')
            return
        previous=page.evaluate('window.__vaultTestState || null')
        prefs=page.evaluate('window.__vaultTestPrefs || {}')
        page.close();page=context.new_page();page.set_default_timeout(10000);page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
        pre="""<script>window.__vaultTestState=STATE;window.__vaultTestPrefs=PREFS;Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem(k){return window.__vaultTestPrefs[k]??null},setItem(k,v){window.__vaultTestPrefs[k]=String(v)}}});Object.defineProperty(window,'indexedDB',{configurable:true,value:{open(){let q={};setTimeout(()=>{q.result={close(){},transaction(){let tx={objectStore(){return {get(){let r={};setTimeout(()=>{r.result=window.__vaultTestState===null?undefined:structuredClone(window.__vaultTestState);r.onsuccess?.()},0);return r},put(s){let value=structuredClone(s);setTimeout(()=>{if(window.__vaultTestFail){tx.error=Error('simulated write failure');tx.onerror?.();return}window.__vaultTestState=value;tx.oncomplete?.()},0)}}},abort(){tx.onabort?.()}};return tx},createObjectStore(){}};q.onsuccess?.()},0);return q}}});</script>""".replace('STATE',json.dumps(previous)).replace('PREFS',json.dumps(prefs))
        local_html=HTML
        for f in ['vault-core.js','vault-i18n.js']:
            local_html=local_html.replace(f'<script src="{f}"></script>','<script>'+ (ROOT/f).read_text(encoding='utf8')+'</script>')
        page.set_content(local_html.replace('<script>',pre+'<script>',1));page.wait_for_timeout(100)
    reload_app();page.wait_for_selector('.tile');page.wait_for_timeout(200)
    assert page.evaluate('state.collection.length')==12
    assert page.evaluate('!storageBlocked90 && !saveFailure90')
    assert page.locator('#heading').inner_text()=='Deine Sammlung'
    print('PASS startup ('+('simulated IndexedDB; CSP not exercised' if mock else 'real IndexedDB and CSP')+')')
    # Themes are presentation only, persist across reload, and have accessible controls.
    before=page.evaluate('JSON.stringify(state)')
    for theme in ('dark','light','red'):
        page.locator('#uiTheme91').select_option(theme)
        assert page.locator('html').get_attribute('data-theme')==theme
        assert page.evaluate('getComputedStyle(document.documentElement).colorScheme')==('light' if theme=='light' else 'dark')
        assert page.evaluate('JSON.stringify(state)')==before
    reload_app();page.wait_for_selector('.tile');assert page.locator('#uiTheme91').input_value()=='red'
    assert page.locator('html').get_attribute('data-theme')=='red'
    page.locator('#navToggle91').click();assert page.locator('#nav').is_hidden();page.locator('#navToggle91').click();assert page.locator('#nav').is_visible()
    page.set_viewport_size({'width':720,'height':900});page.wait_for_timeout(100)
    assert page.locator('#nav').is_hidden();page.locator('#navToggle91').click();assert page.locator('#nav').is_visible()
    page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(100);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
    page.set_viewport_size({'width':1536,'height':960});page.wait_for_timeout(100);assert page.locator('#nav').is_visible()
    page.locator('#uiTheme91').select_option('dark')
    print('PASS themes, unchanged archive, persistence and responsive navigation')
    # Language switching is persistent and does not change filter keys or inventory names.
    page.locator('#uiLanguage09').select_option('en');page.wait_for_timeout(200)
    assert page.locator('#heading').inner_text()=='Your collection';assert page.locator('#typeFilter option[value="Länder"]').inner_text()=='Lands'
    assert page.evaluate('state.collection[0].name')=='Giada, Font of Hope'
    page.locator('.tile').first.locator('summary').click();page.locator('.tile').first.get_by_role('button',name='Edit',exact=True).click();page.wait_for_selector('#cardEdit81[open]')
    assert 'EDIT CARD PROPERTIES' in page.locator('#cardEdit81 .dialog-head').inner_text()
    page.locator('#editUse81-condition').check();page.locator('#editVal81-condition').select_option('Near Mint');page.locator('#editSave81').click();page.wait_for_selector('#cardEdit81',state='hidden');page.wait_for_timeout(300)
    assert page.evaluate('state.collection.some(r=>r.condition==="Near Mint")')
    reload_app();page.wait_for_selector('.tile');assert page.locator('#uiLanguage09').input_value()=='en';assert page.evaluate('state.collection.some(r=>r.condition==="Near Mint")')
    print('PASS English edit + persistent language and inventory after reload')
    page.locator('#uiLanguage09').select_option('de');page.wait_for_timeout(150);assert page.locator('#heading').inner_text()=='Deine Sammlung'
    page.locator('.tile .cardbtn').first.click();page.wait_for_selector('#detail[open]');assert page.locator('.detail-section09').count()>=2;page.locator('#closeDetail').click()
    page.locator('.tools7details summary').click();page.locator('#infiniteToggle8').check();assert page.locator('#infiniteToggle8').is_checked();page.locator('.tools7details summary').click()
    page.locator('#search').fill('Sol Ring');page.wait_for_timeout(300);assert page.locator('.tile').count()==1;page.locator('#search').fill('');page.wait_for_timeout(250)
    page.locator('#nav .nav').filter(has_text='Angels · Beispieldeck').click();page.wait_for_selector('.deck-analysis09');page.get_by_role('button',name='Goldfishing',exact=True).click();page.wait_for_selector('#gameDialog[open]');page.locator('#gameKeep').click();page.locator('#gameNext').click();page.locator('#gameZones [data-zone=library]').get_by_role('button',name='Bibliothek durchsuchen').click();page.wait_for_selector('#libraryDialog8[open]');page.locator('#libCancel8').click();page.locator('#gameDialog [data-close=gameDialog]').click()
    page.locator('#nav .nav').filter(has_text='Demo · Angels').click();page.get_by_role('button',name='Binder-Seiten',exact=True).click();page.wait_for_selector('.binder3d7');assert page.locator('.slot7').count()>0
    print('PASS gallery, search, deck, goldfishing, library and binder')
    # Invalid backups never overwrite existing committed inventory.
    initial=page.evaluate('JSON.stringify(state.collection)');page.locator('#backupfile').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{"version":1,"collection":[{"name":"bad","qty":-4}],"decks":[],"cache":{}}'});page.wait_for_timeout(250);assert page.evaluate('JSON.stringify(state.collection)')==initial
    # Inject stored corruption and reload: preserve archive, do not write a demo.
    valid=page.evaluate('JSON.stringify(state)');page.evaluate("async()=>{let d=await openDB();await new Promise((res,rej)=>{let t=d.transaction('archive','readwrite');t.objectStore('archive').put({version:1,collection:[{name:'bad',qty:-1}],decks:[],cache:{}},'state');t.oncomplete=res;t.onerror=rej})}");reload_app();page.wait_for_selector('#storageWarning90');assert page.evaluate('storageBlocked90');assert page.evaluate("async()=>{let d=await openDB();return new Promise(r=>{let q=d.transaction('archive').objectStore('archive').get('state');q.onsuccess=()=>r(q.result.collection[0].qty)})}")==-1
    page.locator('#backupfile').set_input_files({'name':'valid.json','mimeType':'application/json','buffer':valid.encode()});page.wait_for_function('!storageBlocked90');assert page.evaluate('state.collection.length')==12
    print('PASS invalid backup rejected, corrupted archive protected, valid restore')
    if mock:
        old=page.evaluate('JSON.stringify(state.collection)');page.evaluate('window.__vaultTestFail=true');changed=json.loads(valid);changed['collection'][0]['qty']+=1
        page.locator('#backupfile').set_input_files({'name':'write-failure.json','mimeType':'application/json','buffer':json.dumps(changed).encode()});page.wait_for_timeout(300)
        assert page.evaluate('JSON.stringify(state.collection)')==old
        page.evaluate('window.__vaultTestFail=false');print('PASS simulated restore transaction failure leaves live archive unchanged')
    # Parser caps and two independent scopes (physical inventory / decks).
    assert page.evaluate("parseDeck('2 Sol Ring (CMM) 396')[0].qty") == 2
    assert page.evaluate("(()=>{try{parseDeck('1000001 Sol Ring');return false}catch{return true}})()")
    assert page.evaluate("(()=>{try{parseCSV('Name,Quantity\\nSol Ring,-1');return false}catch{return true}})()")
    print('PASS import parser bounds')
    # Original matcher and indexed matcher must produce identical quantities.
    assert page.evaluate("JSON.stringify(deckMissing(state.decks[0].rows))===JSON.stringify(originalMissing90(state.decks[0].rows))")
    perf=page.evaluate("""()=>{const rows=Array.from({length:50000},(_,i)=>({name:'Card '+i,qty:1,finish:'normal'}));const deck=rows.slice(49000,49100);let t=performance.now();let a=originalMissing90(deck,rows);let old=performance.now()-t;t=performance.now();let b=deckMissing(deck,rows);let now=performance.now()-t;return {old_ms:Math.round(old),new_ms:Math.round(now),equal:JSON.stringify(a)===JSON.stringify(b)}}""")
    assert perf['equal'];print('PASS indexed deck match 50k inventory:',perf)
    if os.environ.get('VAULT_SCREENSHOTS'):
        folder=Path(os.environ['VAULT_SCREENSHOTS']);folder.mkdir(parents=True,exist_ok=True)
        page.evaluate('goV4("all");status("")');page.locator('#uiLanguage09').select_option('en');page.wait_for_timeout(150)
        for theme in ('dark','light','red'):
            page.locator('#uiTheme91').select_option(theme);page.wait_for_timeout(250)
            page.screenshot(path=str(folder/f'collection-{theme}.png'))
        page.locator('.tile .cardbtn').first.click();page.wait_for_timeout(250);page.screenshot(path=str(folder/'inspector-red.png'));page.locator('#closeDetail').click()
        page.locator('#uiTheme91').select_option('light');page.evaluate('goV4("deck:"+state.decks[0].id)');page.wait_for_timeout(200);page.screenshot(path=str(folder/'deck-light.png'))
        page.get_by_role('button',name='Goldfishing',exact=True).click();page.wait_for_selector('#gameDialog[open]');page.locator('#gameKeep').click();page.locator('#gameNext').click();page.evaluate("for(let i=0;i<3&&game.hand.length;i++){gameSelected={zone:'hand',id:game.hand[0].id};gameMove('battlefield',game.hand[0].name==='Plains'?'lands':'permanents')}");page.wait_for_timeout(200);page.screenshot(path=str(folder/'goldfishing-light.png'));page.locator('#gameDialog [data-close=gameDialog]').click()
        page.locator('#uiTheme91').select_option('red');page.locator('#uiLanguage09').select_option('de');page.locator('#nav .nav').filter(has_text='Demo · Angels').click();page.get_by_role('button',name='Binder-Seiten',exact=True).click();page.wait_for_selector('.binder3d7');page.wait_for_timeout(200);page.screenshot(path=str(folder/'binder-red.png'))
        page.evaluate('goV4("all")');page.set_viewport_size({'width':720,'height':900});page.wait_for_timeout(250);page.screenshot(path=str(folder/'collection-red-compact.png'))
    assert not errors,errors
    b.close()
