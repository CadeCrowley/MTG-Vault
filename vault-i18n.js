/* UI labels only. Persisted card metadata, format identifiers and language codes stay intact. */
(function(){'use strict';
const dictionary=Object.create(null);
const entries=`Archiv|Archive
ARCHIV|ARCHIVE
SAMMLUNG|COLLECTION
ORDNER|FOLDERS
DECKS|DECKS
Daten|Data
Wiederherstellen|Restore
↑ Sammlung importieren|↑ Import collection
+ Deck importieren|+ Import deck
+ Deck erstellen|+ Create deck
+ Sammlung|+ Collection
+ Karten|+ Cards
+ Unterbox / Binder|+ Sub-box / binder
+ Hinzufügen|+ Add
Deine Sammlung|Your collection
Ein digitaler Blick auf deine Karten.|A digital view of your cards.
Abrufbericht|Lookup report
Bulk-Datei|Bulk file
Kartendaten laden|Load card data
Abbrechen|Cancel
Preise / Daten aktualisieren|Refresh prices / data
Daten & Preise aktualisieren|Refresh data & prices
Alle Oberflächen|All finishes
Alle Sprachen|All languages
Edition|Set
Anzahl|Quantity
Seltenheit|Rarity
Manawert|Mana value
Preis (hoch zuerst)|Price (highest first)
Farbe|Color
Kartentyp|Card type
Sprache|Language
Sammlernummer|Collector number
Standardsortierung|Default order
Umgekehrt|Reverse order
Alle Farben|All colors
Weiss|White
Blau|Blue
Schwarz|Black
Rot|Red
Grün|Green
Mehrfarbig|Multicolor
Farblos|Colorless
Unbekannt|Unknown
Alle Kartentypen|All card types
Kreaturen|Creatures
Länder|Lands
Artefakte|Artifacts
Verzauberungen|Enchantments
Spontanzauber|Instants
Hexereien|Sorceries
Schlachten|Battles
Andere / unbekannt|Other / unknown
Alle Seltenheiten|All rarities
Alle Editionen|All sets
Keine Gruppierung|No grouping
Nach Typ|By type
Nach Farbe|By color
Nach Edition|By set
Nach Sprache|By language
Nach Deckbereich|By deck section
Grösse|Size
3D-Effekte|3D effects
Umdrehen|Flip
Vorderseite|Front
Vertikal|Vertical
Ziehen zum Drehen · Pfeiltasten zum Blättern · Esc zum Schliessen|Drag to rotate · Arrow keys to browse · Esc to close
Deckname|Deck name
Deckliste (Text)|Deck list (text)
Englische Kartennamen oder ManaBox-CSV empfohlen. Commander/Sideboard-Überschriften werden übernommen.|English card names or ManaBox CSV recommended. Commander/sideboard headings are retained.
Dateiauswahl zurücksetzen|Clear selected file
Automatisch|Automatic
Casual / 60 Karten|Casual / 60 cards
Frei|Custom
Bestandsübernahme|Inventory integration
Nur Deckliste (Bestand unverändert)|Deck list only (inventory unchanged)
Nur fehlende Exemplare ergänzen (Archiv-Abgleich)|Add missing copies only (inventory comparison)
Alle Exemplare zusätzlich hinzufügen|Add all copies to inventory
Zielsammlung|Destination collection
Ziel-Binder / Box|Destination binder / box
Nur Liste: keine Bestandsänderung. Fehlende: Differenz zum Gesamtbestand. Alle: jede Deckkarte zusätzlich als physisches Exemplar, auch wenn bereits vorhanden. Maybeboard wird nie übernommen.|List only: no inventory changes. Missing: difference from existing stock. All: add every deck card as a physical copy, even if already owned. Maybeboard is never added.
CSV / TXT auswählen|Choose CSV / TXT
Deck importieren|Import deck
MEHRERE KARTEN VERSCHIEBEN|MOVE MULTIPLE CARDS
Verschieben|Move
AUFBEWAHRUNGSORTE VERSCHIEBEN|MOVE STORAGE LOCATIONS
Alle auswählen|Select all
Karten, Positionen und Einbandfarben bleiben erhalten.|Cards, slots and cover colors are preserved.
Sammlung|Collection
Typ|Type
Spalten|Columns
Zeilen|Rows
Speichern|Save
Leeren Ort löschen|Delete empty location
KARTEN VERSCHIEBEN|MOVE CARDS
Quelle|Source
Ziel|Destination
Ziel:|Destination:
NEUES DECK|NEW DECK
Erstellen|Create
KARTEN ZUM DECK|ADD CARDS TO DECK
Bereich|Section
Sammlung durchsuchen|Search collection
Zurück|Back
← Zurück|← Back
Weiter|Next
Weiter →|Next →
Wunschkarte (nicht im Besitz)|Wishlist card (not owned)
Wunschkarte hinzufügen|Add wishlist card
SAMMLUNGSIMPORT · CSV / TXT|COLLECTION IMPORT · CSV / TXT
Importmodus|Import mode
Dateiordner übernehmen / TXT in Unsortiert|Use file folders / TXT into Unsorted
Alle Karten in einen Aufbewahrungsort|All cards into one storage location
Ziel-Binder / Box (nur bei Einzelziel)|Destination binder / box (single destination only)
Bestandsstrategie|Inventory strategy
Zielbestand ersetzen|Replace destination inventory
Zum Zielbestand hinzufügen|Append to destination inventory
Hinzufügen: Karten werden zusätzlich gezählt. Ersetzen: bisherige Besitzkarten des ausgewählten Ziels werden entfernt und durch die Datei ersetzt. Andere Sammlungen bleiben erhalten.|Append: add copies. Replace: replace the selected destination's inventory with the file. Other collections are unaffected.
Decks zusätzlich als Decklisten importieren|Also import decks as deck lists
Deckzeilen im physischen Bestand|Deck entries in physical inventory
Deckzeilen nicht zum Bestand hinzufügen|Do not add deck entries to inventory
Alle Deckzeilen als separate physische Exemplare übernehmen|Add all deck entries as separate physical copies
TXT: eine Karte je Zeile, z. B. 2 Sol Ring (CMM) 396. Ohne Edition, Sprache oder Zustand bleiben diese Angaben unbekannt. TXT-Zeilen werden als Besitzkarten importiert; für reine Decklisten den Deckimport verwenden.|TXT: one card per line, e.g. 2 Sol Ring (CMM) 396. Missing set, language or condition stays unknown. TXT collection rows are owned cards; use deck import for deck lists only.
Decklisten zählen nie zusätzlich zum Gesamtbestand. Separate physische Exemplare nur wählen, wenn sie nicht bereits in anderen Zeilen erfasst sind.|Deck lists do not count towards physical inventory. Add separate physical copies only if they are not already included elsewhere.
Hand behalten|Keep hand
Karte ziehen|Draw card
Zug 1 ziehen|Draw on turn 1
Nächster Zug|Next turn
Bibliothek mischen|Shuffle library
− Leben|− Life
+ Leben|+ Life
Rückgängig|Undo
Neustart|Restart
Kartengrösse|Card size
DECK LÖSCHEN|DELETE DECK
Löschmodus|Delete mode
Nur Deckliste löschen|Delete deck list only
Deckliste und ausgewählte Besitzkarten löschen|Delete deck list and selected physical cards
Bestand, aus dem Karten entfernt werden sollen|Inventory to remove cards from
Nur passende Exemplare bis zur Deckmenge (ohne Maybeboard). Decklisten reservieren keine Karten: Die tatsächliche Zuordnung zu einem Deck ist nicht bekannt. Prüfe deshalb den Ort und jede Menge. Karten, die auch zu anderen Decklisten passen, sind zunächst abgewählt.|Only matching copies up to deck quantity (excluding maybeboard). Deck lists do not reserve physical cards. Check each location and quantity. Copies matching other decks are deselected by default.
Nur ohne Überschneidung auswählen|Select non-overlapping cards only
Alle abwählen|Deselect all
Dauerhafte Löschung. Vorher Backup erstellen. Andere Decklisten und die Kartendatenbank bleiben unverändert.|Permanent deletion. Back up first. Other decks and the card catalog remain unchanged.
Deck löschen|Delete deck
KARTENANSICHT|CARD VIEW
MTG VAULT · BEDIENUNG|MTG VAULT · HELP
Hilfe|Help
Alle Karten|All cards
Foil-Sammlung|Foil collection
Meine Sammlung|My collection
KARTEN|CARDS
AUSGABEN|PRINTINGS
DATEN GELADEN|DATA LOADED
MARKTPREIS (SCHÄTZUNG)|ESTIMATED VALUE
BEWERTETE KARTEN|PRICED CARDS
Weitere Aktionen|More actions
Filter & Ansicht|Filters & view
Weitere Filter & Darstellung|More filters & display
Filter zurücksetzen|Reset filters
Alle Untertypen / Eigenschaften|All subtypes / properties
Nur direkt abgelegte Karten|Directly stored cards only
Box inkl. Unterboxen|Box including sub-boxes
Mehrfachauswahl|Multi-select
Mehrfachauswahl beenden|End multi-select
Alle gefilterten auswählen|Select all filtered
Aktuelle Seite auswählen|Select current page
Auswahl leeren|Clear selection
Auswahl bearbeiten|Edit selection
Auswahl verschieben|Move selection
Auswahl löschen|Delete selection
Auswahl aufheben|Clear selection
Auswahl|Selection
Bearbeiten|Edit
Kartenaktionen|Card actions
Karteneigenschaften bearbeiten|Edit card properties
KARTENEIGENSCHAFTEN BEARBEITEN|EDIT CARD PROPERTIES
Änderungen speichern|Save changes
Nach dem Speichern Kartendaten abgleichen (automatischer Katalog)|Refresh card data after saving (automatic catalog)
Nur angehakte Felder werden geändert. Leere Werte bei aktivierten Feldern entfernen die entsprechende Angabe. Ohne Häkchen bleiben auch unterschiedliche Werte erhalten.|Only checked fields are changed. Empty enabled fields clear the value. Unchecked fields retain existing values.
Edition = Set-Code (z. B. FDN, NEO). Wenn die Sammlernummer fehlt, wird beim nächsten Katalogabgleich nach Kartenname und Edition gesucht. Bei mehreren unterschiedlichen Druckvarianten bitte die Nummer einzeln ergänzen. Eine neue Sammlernummer gilt für alle ausgewählten Exemplare.|Set = set code (e.g. FDN, NEO). Without a collector number the next catalog refresh searches by card name and set. If multiple printings exist, enter the number individually. A new collector number applies to all selected copies.
Zustand|Condition
Oberfläche|Finish
Bestand|Inventory
Katalog|Catalog
Regeltext|Rules text
Edition (Bestand)|Set (inventory)
Sammlernummer (Bestand)|Collector number (inventory)
Katalogausgabe|Catalog set
Katalognummer|Catalog number
Sprache (Bestand)|Language (inventory)
Bildsprache|Image language
Künstler|Artist
Ordner|Folder
Deckbereich|Deck section
Nicht erfasst|Not recorded
Unbekannt / nicht erfasst|Unknown / not recorded
Unbekannt / leer|Unknown / blank
Gemischte Werte|Mixed values
Bisher nicht erfasst|Not previously recorded
Sprache unbekannt|Unknown language
Edition unbekannt|Unknown set
Zustand unbekannt|Unknown condition
Deutsch|German
Englisch|English
Französisch|French
Italienisch|Italian
Spanisch|Spanish
Portugiesisch|Portuguese
Japanisch|Japanese
Koreanisch|Korean
Russisch|Russian
Hebräisch|Hebrew
Chinesisch (vereinfacht)|Chinese (simplified)
Chinesisch (traditionell)|Chinese (traditional)
Keine Editionsdaten|No printing data
Preis: –|Price: –
Kartenbild noch nicht geladen|Card image not loaded
Kartenrückseite nicht verfügbar|Card back unavailable
Kartenname, Edition, Typ …|Card name, set, type …
Karten suchen|Search cards
Schliessen|Close
Karten verschieben|Move cards
Zum Deck hinzufügen|Add to deck
CSV / TXT hier importieren|Import CSV / TXT here
CSV / TXT in diese Sammlung|Import CSV / TXT into this collection
Sammlung umbenennen|Rename collection
Binder / Boxen verschieben|Move binders / boxes
Binder / Box verschieben|Move binder / box
Box-Ansicht|Box view
Binder-Seiten|Binder pages
Übergeordnete Box (optional)|Parent box (optional)
Oberste Ebene der Sammlung|Collection root
Unterboxen & Binder|Sub-boxes & binders
Neu einordnen|Reorder slots
+ Abschnitt|+ Section
+ Doppelseite|+ Two-page spread
Position wählen / tauschen|Select / swap slot
Keine Karten für diese Auswahl.|No cards match this selection.
Weitere laden|Load more
Einträge|Entries
Deck bearbeiten|Edit deck
Gefilterte Deckkarten bearbeiten|Edit filtered deck cards
Menge|Quantity
Commander auswählen|Select commander
Commander lösen|Remove commander
Als Commander|Set as commander
Commander aus Mainboard auswählen …|Select commander from mainboard …
Noch kein Commander zugewiesen.|No commander assigned yet.
Kartentypen · Mainboard|Card types · Mainboard
Manakurve · Mainboard|Mana curve · Mainboard
Kartentypen im Mainboard · Mehrfachtypen werden nach Hauptkategorie gezählt; Commander separat.|Mainboard card types · Multi-type cards are counted once; commander separately.
Kommandozone|Command zone
Spielfeld · Permanents|Battlefield · Permanents
Spielfeld · Länder / Mana|Battlefield · Lands / mana
Spielfeld|Battlefield
Bibliothek|Library
Friedhof|Graveyard
Exil|Exile
Karten hier ablegen|Drop cards here
Oben ablegen|Place on top
Unten ablegen|Place on bottom
Bibliothek durchsuchen|Search library
BIBLIOTHEK DURCHSUCHEN|SEARCH LIBRARY
Suche nach Name, Typ, Untertyp oder Regeltext. Wähle die Karten, die dein Effekt erlaubt. Beim Abschluss wird die verbleibende Bibliothek gemischt.|Search by name, type, subtype or rules text. Select cards permitted by your effect. The remaining library is shuffled on confirmation.
z. B. Engel, Land, Sol Ring …|e.g. Angel, Land, Sol Ring …
Bibliothek oben (nach Mischen)|Top of library (after shuffling)
Auswahl übernehmen & mischen|Apply selection & shuffle
Ohne Auswahl mischen|Shuffle without selection
Lupe|Inspect
Tappen|Tap
Enttappen|Untap
Lösen|Detach
An Karte anlegen …|Attach to card …
+ Marker|+ Counter
− Marker|− Counter
Eigener Marker …|Custom counter …
Eile|Haste
Fliegend|Flying
Wachsamkeit|Vigilance
Schild|Shield
Spieloptionen|Game options
Freies Solo-Testspiel. Kosten, Effekte, Trigger und Regeln werden manuell abgewickelt.|Manual solo playtest. Costs, effects, triggers and rules are handled manually.
Ziehen: Zone wechseln · Auf Karte ziehen: anlegen · ±: Marker · Lupe: Grossansicht|Drag to change zone · Drop onto card to attach · ±: counters · Inspect: enlarged view
Legendär|Legendary
Legendäre Kreatur|Legendary creature
Standardland|Basic land
Verschneit|Snow
Spielstein|Token
Engel|Angel
Ausrüstung|Equipment
Vollständige Deckansicht, gruppiert nach Kartentyp und Deckbereich.|Deck overview with card types and deck sections.
Kartenmatrix · 3D-Perspektive · interaktive Einzelansicht|Card gallery · 3D perspective · interactive inspector
LOKALES ARCHIV · Regelmässig Backup exportieren.|LOCAL ARCHIVE · Export backups regularly.
DEMO-MODUS · Beispielkarten, kein persönlicher Bestand.|DEMO MODE · Sample cards, no personal inventory.
Lokaler Bestand geladen. Für Preise und Sprache Kartendaten aktualisieren.|Local inventory loaded. Refresh card data for prices and languages.
Beispielbestand · Kartendaten bei Bedarf laden.|Sample inventory · Load card data when needed.
Beispielbestand mit Platzhaltern. Kartendaten laden, um echte Bilder abzurufen.|Sample inventory with placeholders. Load card data for real images.
Aktuellen Bestand durch das Backup ersetzen?|Replace current inventory with this backup?
Beispielbestand laden? Der aktuelle Bestand wird ersetzt. Vorher Backup sichern.|Load sample inventory? Current inventory will be replaced. Back up first.
Ungültige Anzahl.|Invalid quantity.
Bitte einen Namen eingeben.|Enter a name.
Bitte zuerst ein Deck erstellen.|Create a deck first.
Bitte zuerst eine weitere Sammlung erstellen.|Create another collection first.
Keine Auswahl.|No selection.
Keine Karten in der Deckliste.|No cards in the deck list.
CSV enthält keine Karten.|CSV contains no cards.
CSV enthält ein nicht geschlossenes Anführungszeichen.|CSV contains an unclosed quotation mark.
Keine gültigen Karten gefunden.|No valid cards found.
Keine passenden Karten im Bestand.|No matching cards in inventory.
Sammlung gespeichert.|Collection saved.
Deck geändert.|Deck updated.
Deckbereich geändert.|Deck section updated.
Position getauscht.|Slot swapped.
Positionen sortiert.|Slots reordered.
Platz ergänzt.|Space added.
Karte zum Deck hinzugefügt.|Card added to deck.
Bitte gültige Anzahl und anderes Ziel wählen.|Choose a valid quantity and a different destination.
Eine Box kann nicht in sich selbst oder ihre Unterbox verschoben werden.|A box cannot be moved into itself or its descendants.
Speichern fehlgeschlagen. Änderungen wurden zurückgenommen.|Save failed. Changes were rolled back.
Speicherung fehlgeschlagen. Verschiebung zurückgenommen.|Save failed. Move rolled back.
Scroll-Einstellung gespeichert.|Scroll preference saved.
Backup wiederhergestellt.|Backup restored.
Nur eine vergleichbare Quelle verfügbar.|Only one comparable source available.
Keine vergleichbaren EUR-Referenzpreise.|No comparable EUR reference prices.
TCGplayer öffnen ↗|Open TCGplayer ↗
Referenzpreise via Scryfall, nicht sprach- oder zustandsspezifisch.|Reference prices via Scryfall, not language- or condition-specific.
Noch nicht aktualisiert.|Not yet refreshed.
Inoffizieller privater Fan-Prototyp. Magic: The Gathering und Kartenbilder gehören ihren jeweiligen Rechteinhabern. Kartendaten und Bilder:|Unofficial fan prototype. Magic: The Gathering and card images belong to their respective owners. Card data and images:
. Kein Konto erforderlich.|. No account required.
Lokalen Bestand als JSON sichern|Export local inventory as JSON backup
Kartendaten und Referenzpreise aktualisieren|Refresh card data and reference prices
Untertyp oder Karteneigenschaft auswählen, z. B. Engel oder legendäre Kreatur|Choose a subtype or card property, e.g. Angel or legendary creature
Für diese Ansicht automatisch nachladen statt blättern|Automatically load more in this view instead of paging
Sprache, Zustand, Edition, Nummer und Oberfläche ändern|Change language, condition, set, number and finish
Ausgewählte Exemplare gemeinsam bearbeiten; nur angehakte Felder ändern|Edit selected copies together; change checked fields only
Alle Deckkarten entsprechend den aktuellen Filtern bearbeiten, ohne den Bestand zu ändern|Edit all filtered deck cards without modifying inventory
Anzahl der zu bearbeitenden Exemplare (0 = auslassen)|Number of copies to edit (0 = skip)
Physischer Bestand · Decklisten bleiben unverändert. Positionen und Gesamtanzahl bleiben erhalten.|Physical inventory · Deck lists, slots and total quantity are unchanged.
Nur den physischen Bestand|Physical inventory only
Nur die Deckliste|Deck list only
Name der neuen Sammlung:|Name of new collection:
Sammlung umbenennen:|Rename collection:
Neue Anzahl (0 = entfernen):|New quantity (0 = remove):
Name des Markers:|Counter name:
Format (Commander, Casual / 60 Karten, Frei)|Format (Commander, Casual / 60 Karten, Frei)
BINDER / STECKPLÄTZE|BINDER / SLOTS
BOX / KARTEIKARTEN|BOX / CARD SLOTS
Physisches Layout: Filter beeinflussen nur die Matrix. Sortierung wird erst durch explizites Neueinordnen übernommen.|Physical layout: filters affect the gallery only. Sorting applies only after explicit slot reordering.
Keine Karten in der Datei|No cards in the file
Maximal 1000 Karten für Goldfishing.|Maximum 1000 cards for goldfishing.
Das Mainboard ist leer.|The mainboard is empty.
Bitte zuerst alle Karten an einen anderen Ort verschieben.|Move all cards to another location first.
Bitte zuerst alle Unterboxen und Binder verschieben.|Move all child boxes and binders first.
Ungültiges Vault-Backup|Invalid Vault backup
Katalogabruf abgebrochen.|Catalog retrieval canceled.
Scryfall-Katalog wird geprüft und bei Bedarf automatisch heruntergeladen. Beim ersten Download mehrere hundert MB.|Checking the Scryfall catalog and downloading if needed. Initial download may be several hundred MB.
Bitte Start-Vault.cmd verwenden. Ohne lokalen Server ist nur Bulk-Datei möglich.|Use Start-Vault.cmd. Without the local server only a bulk file can be loaded.
? Hilfe|? Help
Edition / Set-Code|Set / set code
Menge ändern|Change quantity
Phyrexianisch|Phyrexian
Latein|Latin
Arabisch|Arabic
Altgriechisch|Ancient Greek
Marktpreis|Market price
MARKTPREIS · EUR|REFERENCE PRICE · EUR
Kein Referenzpreis|No reference price
Angebote auf Cardmarket ↗|View offers on Cardmarket ↗
Auf Scryfall ansehen ↗|View on Scryfall ↗
Regeltext wird nach dem Laden der Kartendaten angezeigt.|Rules text appears after loading card data.
Hinweis: Die Bildsprache kann von der erfassten Sprache abweichen.|Note: image language may differ from the recorded language.
Bibliothek oben|Top of library
Bibliothek unten|Bottom of library
→ Hand|→ Hand
→ Friedhof|→ Graveyard
→ Exil|→ Exile
→ Spielfeld|→ Battlefield
→ Kommandozone|→ Command zone
→ Bibliothek|→ Library
Deckliste eingeben oder CSV/TXT auswählen.|Enter a deck list or choose CSV/TXT.
Kein physischer Bestand wird verändert.|Physical inventory is unchanged.
Manakurve · bekannte Nichtlandkarten im Mainboard|Mana curve · known nonland cards in mainboard
Nur die Deckliste wird gelöscht. Der Bestand bleibt unverändert.|Only the deck list is deleted. Inventory is unchanged.
Automatischen Scryfall-Katalog lokal abgleichen; kein manueller Download erforderlich.|Match against the automatic local Scryfall catalog; no manual download required.
Katalog auf Aktualität prüfen (max. einmal täglich) und Preise lokal abgleichen.|Check catalog freshness (at most daily) and refresh prices locally.
CSV oder TXT in eine Sammlung bzw. einen konkreten Binder oder eine Box importieren. Anhängen erhöht Stückzahlen; Ersetzen leert nur das gewählte Ziel.|Import CSV or TXT into a collection or specific binder or box. Append increases counts; replace clears only the chosen destination.
Scryfall All Cards lokal abgleichen. Bevorzugt für grosse Sammlungen; keine Live-Abfrage für die Metadaten.|Match against a local Scryfall All Cards file. Preferred for large collections; no live metadata queries.
JSON-Bericht über nicht aufgelöste Karten und Sprachabweichungen exportieren.|Export a JSON report of unresolved cards and language mismatches.
Bestandszeilen markieren und Stückzahlen wählen, um sie gemeinsam zu verschieben oder zu löschen.|Select inventory rows and quantities to move or delete together.
Alle passenden Bestandszeilen über sämtliche Galerieseiten markieren.|Select all matching inventory rows across gallery pages.
Nur die auf dieser Seite sichtbaren Karten markieren.|Select only cards visible on this page.
Ausgewählte Exemplare in einen anderen Aufbewahrungsort verschieben, ohne Gesamtbestand zu ändern.|Move selected copies to another storage location without changing total stock.
Ausgewählte physische Exemplare dauerhaft entfernen. Decklisten bleiben unverändert.|Permanently remove selected physical copies. Deck lists are unchanged.
Kompletten Aufbewahrungsort samt Karten und Positionen in eine andere Sammlung verschieben.|Move the entire storage location with cards and positions into another collection.
Mehrere Aufbewahrungsorte gemeinsam in eine andere Sammlung verschieben.|Move multiple storage locations together into another collection.
Galerie mit frei sortierbaren Karten anzeigen.|Show the sortable gallery.
Physische Binderpositionen und Seiten anzeigen.|Show physical binder slots and pages.
Physische Reihenfolge der Box anzeigen.|Show the physical order of the box.
Solo-Testspiel ohne automatische Regelengine starten.|Start a solo playtest without automated rules enforcement.
Karten zur Deckliste hinzufügen; der physische Bestand bleibt unverändert.|Add cards to the deck list; physical inventory is unchanged.
Deckliste löschen; optional ausgewählte physische Exemplare entfernen.|Delete a deck list; optionally remove selected physical copies.
Deckliste importieren, wahlweise ohne, mit fehlenden oder mit allen Besitzkarten.|Import a deck list without inventory changes, with missing copies, or with all copies.
Sammlung, Decks, Positionen und Kartendaten als JSON sichern.|Back up collection, decks, slots and card data as JSON.
Archiv aus JSON-Backup wiederherstellen.|Restore the archive from a JSON backup.
Alle Karten in einer Matrix ohne Typ- oder Bereichsüberschriften.|All cards in one gallery without type or section headings.
Name oder Format des Decks ändern.|Change the deck name or format.
Exemplare an einen anderen Aufbewahrungsort verschieben.|Move copies to another storage location.
Anzahl in der Deckliste ändern, ohne den Bestand zu verändern.|Change deck list quantity without changing inventory.
Karte zwischen Deckbereichen verschieben.|Move a card between deck sections.
Direkt in diesen Binder oder diese Box importieren, auch wenn noch keine Karten vorhanden sind.|Import into this binder or box, even if empty.
Bitte zuerst einen Ziel-Binder oder eine Box erstellen.|Create a destination binder or box first.
Bitte zuerst alle Unterboxen und Binder verschieben.|Move all child boxes and binders first.
Speichern fehlgeschlagen. Die Löschung wurde zurückgenommen.|Save failed. Deletion rolled back.
Bestand hinzufügen? Wiederholter Import kann Stückzahlen verdoppeln.|Append inventory? Repeated imports may duplicate quantities.
Bestand dieses Aufbewahrungsorts ersetzen?|Replace inventory in this storage location?
Bestand dieser Sammlung ersetzen? Andere Sammlungen bleiben bestehen.|Replace this collection's inventory? Other collections remain unchanged.
Beispielbestand durch dein erstes echtes Deck ersetzen?|Replace the sample collection with your first real deck?
Bitte gültige Anzahl und anderes Ziel wählen.|Choose a valid quantity and a different destination.
Gruppiert die Galerie; Keine Gruppierung zeigt eine zusammenhängende Matrix.|Group the gallery; No grouping displays a single grid.
Anhängen addiert Exemplare; Ersetzen entfernt den bisherigen Zielbestand.|Append adds copies; replace removes the previous destination inventory.
Legt fest, welche Exemplare zum physischen Bestand hinzugefügt werden.|Determines which copies are added to physical inventory.
Ordner aus CSV übernehmen oder einen vorhandenen Binder / eine Box auswählen.|Use CSV folders or choose an existing binder / box.
Ziel für alle importierten Besitzkarten.|Destination for all imported physical cards.
Kehrt die Sortierreihenfolge um.|Reverse sort direction.
Option auswählen|Select an option.`;
for(const line of entries.split('\n')){const i=line.indexOf('|');if(i>0)dictionary[line.slice(0,i)]=line.slice(i+1)}
// Dynamic UI phrases. Only used for UI nodes and dialogs, never for state writes.
const phrases=[[/^Mulligan: (\d+) Karte\(n\) aus der Hand wählen und unten ablegen\.$/,'Mulligan: select $1 card(s) from hand and put them on the bottom.'],[/^(\d+) Exemplare in (\d+) Einträgen · (\d+) Felder gewählt\.$/,'$1 copies in $2 rows · $3 fields selected.'],[/^(\d+) Karten fehlen im physischen Gesamtbestand.*$/,'$1 cards missing from physical inventory (including sideboard and companion, excluding maybeboard). Unspecified sets match by name. Deck lists do not reserve copies.'],[/^(\d+) Karten in der Liste · (\d+) im Gesamtbestand abgedeckt · (\d+) fehlend \(ohne Maybeboard\)\./,'$1 cards in list · $2 covered by inventory · $3 missing (excluding maybeboard).'],[/^Spielfeld · Permanents( · \d+)$/,'Battlefield · Permanents$1'],[/^Spielfeld · Länder \/ Mana( · \d+)$/,'Battlefield · Lands / mana$1'],[/^Bibliothek( · \d+)$/,'Library$1'],[/^Kommandozone( · \d+)$/,'Command zone$1'],[/^Friedhof( · \d+)$/,'Graveyard$1'],[/^Exil( · \d+)$/,'Exile$1'],[/ \/ Karte$/,' / card'],[/ für (\d+) Karten$/,' for $1 cards'],[/^Referenzpreise via Scryfall, nicht sprach- oder zustandsspezifisch\. Abruf:/,'Reference prices via Scryfall, not language- or condition-specific. Retrieved:'],[/^(.*) · gleichgewichteter Mittelwert aus (\d+) Quellen$/,'$1 · equally weighted mean from $2 sources'],[/^Deckliste: (.*) · Physischer Bestand bleibt unverändert\.$/,'Deck list: $1 · Physical inventory is unchanged.'],[/^Zug (\d+) · (\d+) Leben · Bibliothek (\d+) · Hand (\d+) · Mulligans (\d+)$/,'Turn $1 · $2 life · Library $3 · Hand $4 · Mulligans $5'],[/^Filter & Ansicht · (\d+) aktiv$/,'Filters & view · $1 active'],[/^Seite (\d+) \/ (\d+) · (\d+) Einträge$/,'Page $1 / $2 · $3 entries'],[/^Seiten (.+)$/,'Pages $1'],[/^Abschnitt (\d+ \/ \d+)$/,'Section $1'],[/^Position (\d+)(.*)$/,'Slot $1$2'],[/^Getrennte Sammlung · (\d+) Aufbewahrungsorte$/,'Separate collection · $1 storage locations'],[/^Hauptdeck \+ Commander:/,'Mainboard + Commander:'],[/^Länder:/,'Lands:'],[/^(\d+) ausgewählt · (\d+) Treffer \/ (\d+)$/,'$1 selected · $2 matches / $3'],[/^(\d+) Exemplare mit 2 Quellen$/,'$1 copies with 2 sources'],[/^Bildsprache:/,'Image language:'],[/^Bisher:/,'Previous:'],[/^(\d+) Exemplare bearbeitet\. Gesamtanzahl unverändert\.(.*)$/,'$1 copies edited. Total quantity unchanged.$2'],[/^(\d+) Karten verschoben\. Gesamtbestand unverändert\.(.*)$/,'$1 cards moved. Total inventory unchanged.$2'],[/^Katalogdownload:/,'Catalog download:'],[/^Bulk-Import:/,'Bulk import:'],[/^Bulk-Datei:/,'Bulk file:'],[/^Speichern fehlgeschlagen:/,'Save failed:'],[/^Katalogabruf fehlgeschlagen:/,'Catalog retrieval failed:'],[/^Ungültige Kartenanzahl:/,'Invalid card quantity:'],[/^Ungültige Anzahl:/,'Invalid quantity:'],[/^Anzahl für /,'Quantity for '],[/^Auswählen: /,'Select: '],[/^Ausgewählte Anzahl: /,'Selected quantity: '],[/ · (\d+) Quellen$/,' · $1 sources'],[/ · 1 Quelle$/,' · 1 source'],[/ gesamt$/,' total'],[/^(\d+) Karten$/,'$1 cards'],[/^(\d+) \/ (\d+) Einträge$/,'$1 / $2 entries']];
let language='de';try{language=localStorage.getItem('mtg-vault-ui-language')==='en'?'en':'de'}catch{}
const originals=new WeakMap(), attrs=new WeakMap();
const excluded=n=>n.parentElement?.closest('script,style,textarea,code, .cardlabel > b, .placeholder strong, .collectionnav, .locationnav, [data-vault-user-text]');
function tr(s){if(typeof s!=='string'||language!=='en')return s;const t=s.trim();if(dictionary[t])return s.replace(t,dictionary[t]);for(const [pattern,v] of phrases){if(pattern.test(t))return s.replace(t,t.replace(pattern,v))}return s;}
function text(n){if(!n.parentElement||excluded(n))return;let rec=originals.get(n);if(!rec||rec.last!==n.data)rec={source:n.data,last:n.data};const next=tr(rec.source);rec.last=next;originals.set(n,rec);if(n.data!==next){if(n.parentElement.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=rec.source;n.data=next;}}
function attributes(e){if(e.matches('script,style,textarea,[data-vault-user-text]'))return;let rec=attrs.get(e)||{};for(const k of ['title','placeholder','aria-label']){let v=e.getAttribute(k);if(v===null)continue;let old=rec[k];if(!old||old.last!==v)old={source:v,last:v};let next=tr(old.source);old.last=next;rec[k]=old;if(v!==next)e.setAttribute(k,next)}attrs.set(e,rec)}
function walk(n){if(n.nodeType===3){text(n);return}if(n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)return;if(n.nodeType===1)attributes(n);const w=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){if(x.nodeType===3)text(x);else attributes(x)}}
function start(){const nativeAlert=window.alert.bind(window),nativeConfirm=window.confirm.bind(window),nativePrompt=window.prompt.bind(window);window.alert=s=>nativeAlert(tr(String(s)));window.confirm=s=>nativeConfirm(tr(String(s)));window.prompt=(s,d)=>nativePrompt(tr(String(s)),d);let select=document.createElement('select');select.id='uiLanguage09';select.setAttribute('aria-label','UI language / Oberflächensprache');select.innerHTML='<option value="de">DE</option><option value="en">EN</option>';select.value=language;document.querySelector('header .topactions').prepend(select);function update(){document.documentElement.lang=language==='en'?'en':'de-CH';walk(document.body)}select.addEventListener('change',()=>{language=select.value;try{localStorage.setItem('mtg-vault-ui-language',language)}catch{}update()});update();const obs=new MutationObserver(records=>{if(language!=='en')return;const roots=new Set();for(const r of records){if(r.type==='characterData')roots.add(r.target);else if(r.type==='attributes')attributes(r.target);else for(const n of r.addedNodes)roots.add(n)}for(const n of roots)if(n.isConnected)walk(n)});obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});}
window.VaultI18n={start,tr,get language(){return language}};
})();
