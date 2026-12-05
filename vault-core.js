/* Shared validation: browser and dependency-free Node regression tests. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VaultCore=api;})(globalThis,()=>{
'use strict';
const MAX_COPIES=1000000, MAX_ROWS=250000, MAX_FILE=128*1024*1024;
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const text=x=>typeof x==='string'&&x.length<=10000;
const id=x=>typeof x==='string'&&x.length>0&&x.length<=256;
const qty=x=>Number.isSafeInteger(x)&&x>0&&x<=MAX_COPIES;
function validate(s){
 const fail=m=>{throw new Error(m)};
 if(!obj(s)||s.version!==1||!Array.isArray(s.collection)||!Array.isArray(s.decks)||!obj(s.cache))fail('Invalid backup structure or unsupported version.');
 let count=0, rows=0;const rowIds=new Set(),deckIds=new Set();
 function checkRow(r,physical){if(!obj(r)||!text(r.name)||!r.name.trim()||!qty(r.qty))fail('Invalid card name or quantity.'); if(++rows>MAX_ROWS)fail('Too many inventory rows.');for(const k of ['id','set','number','finish','binder','binderType','lang','condition','section','locId','collectionId','rowId'])if(r[k]!=null&&!text(r[k]))fail('Invalid card field: '+k);if(physical){count+=r.qty;if(count>MAX_COPIES)fail('Physical inventory exceeds safety limit.');if(r.rowId){if(rowIds.has(r.rowId))fail('Duplicate inventory row ID.');rowIds.add(r.rowId)}}}
 for(const r of s.collection)checkRow(r,true);
 for(const d of s.decks){if(!obj(d)||!text(d.name)||!Array.isArray(d.rows)||d.format!=null&&!text(d.format))fail('Invalid deck.');if(d.id){if(!id(d.id)||deckIds.has(d.id))fail('Invalid or duplicate deck ID.');deckIds.add(d.id)}let n=0;for(const r of d.rows){checkRow(r,false);n+=r.qty;if(n>MAX_COPIES)fail('Deck exceeds safety limit.')}}
 const collections=new Map(),locations=new Map();
 if(s.collections!=null){if(!Array.isArray(s.collections)||s.collections.length>10000)fail('Invalid collections.');for(const c of s.collections){if(!obj(c)||!id(c.id)||!text(c.name)||collections.has(c.id))fail('Invalid or duplicate collection ID.');collections.set(c.id,c)}}
 if(s.locations!=null){if(!Array.isArray(s.locations)||s.locations.length>10000)fail('Invalid storage locations.');let slots=0;for(const l of s.locations){if(!obj(l)||!id(l.id)||!text(l.name)||locations.has(l.id)||!collections.has(l.collectionId)||!['box','binder'].includes(l.type))fail('Invalid storage location.');if(l.slots!=null&&(!Array.isArray(l.slots)||l.slots.some(v=>v!==null&&!id(v))))fail('Invalid slot data.');slots+=l.slots?.length||0;if(slots>MAX_COPIES*2)fail('Too many storage slots.');locations.set(l.id,l)}for(const l of locations.values()){const seen=new Set([l.id]);let p=l;while(p.parentId){p=locations.get(p.parentId);if(!p||p.type!=='box'||p.collectionId!==l.collectionId||seen.has(p.id))fail('Invalid or cyclic storage hierarchy.');seen.add(p.id);if(seen.size>128)fail('Storage hierarchy exceeds 128 levels.')}}}
 // Legacy backups may omit locations and row IDs. Existing slots are lazily populated;
 // stale slot references are repaired by the existing syncSlots routine, not counted as stock.
 for(const r of s.collection)if(r.locId&&locations.size&&(!locations.has(r.locId)||r.collectionId&&locations.get(r.locId).collectionId!==r.collectionId))fail('Invalid inventory location reference.');
 if(Object.keys(s.cache).length>MAX_ROWS)fail('Too many cached cards.');
 for(const [k,c] of Object.entries(s.cache)){if(['__proto__','prototype','constructor'].includes(k)||!obj(c))fail('Invalid catalog cache entry.');for(const field of ['name','printed_name','type_line','printed_type_line','oracle_text','printed_text','lang','set','set_name','collector_number','layout','mana_cost','artist','rarity','id','card_back_id','scryfall_uri'])if(c[field]!=null&&!text(c[field]))fail('Invalid catalog field: '+field);if(c.card_faces!=null&&(!Array.isArray(c.card_faces)||c.card_faces.length>10||c.card_faces.some(f=>!obj(f)||['name','printed_name','type_line','printed_type_line','oracle_text','printed_text'].some(k=>f[k]!=null&&!text(f[k])))))fail('Invalid catalog faces.');if(c.prices!=null&&!obj(c.prices))fail('Invalid prices.');for(const field of ['colors','color_identity'])if(c[field]!=null&&(!Array.isArray(c[field])||c[field].some(v=>typeof v!=='string')))fail('Invalid card colors.');}
 if(s.scrollPrefs8!=null&&(!obj(s.scrollPrefs8)||Object.values(s.scrollPrefs8).some(v=>typeof v!=='boolean')))fail('Invalid view preferences.');
 if(s.marketFx8!=null&&(!obj(s.marketFx8)||!Number.isFinite(s.marketFx8.usd_per_eur)||s.marketFx8.usd_per_eur<=0))fail('Invalid exchange rate.');
 return {cards:count,rows,decks:s.decks.length,collections:collections.size,locations:locations.size};
}
function parseBackup(raw){if(typeof raw!=='string'||raw.length>MAX_FILE)throw Error('Backup exceeds safety limit.');const s=JSON.parse(raw);validate(s);return s;}
function groupCounts(rows){const loc=new Map(),coll=new Map();let total=0,foil=0;for(const r of rows){total+=r.qty;loc.set(r.locId,(loc.get(r.locId)||0)+r.qty);coll.set(r.collectionId,(coll.get(r.collectionId)||0)+r.qty);if(['foil','etched','true','yes','1','traditional foil'].includes(String(r.finish||'').trim().toLowerCase()))foil+=r.qty;}return {loc,coll,total,foil};}
return Object.freeze({validate,parseBackup,groupCounts,MAX_COPIES,MAX_ROWS,MAX_FILE});
});
