MTG Vault v0.9.1 - Themes & Visual Polish
=========================================
Beta-Kandidat, noch nicht auf GitHub veröffentlicht.

Neu: Dark, Hell/Light und Red (Weinrot, Schwarz, Gold und Weiss).
Theme-Wähler oben neben DE/EN. Die Auswahl wird lokal im Browser gespeichert.
Navigation links kann ein- und ausgeblendet werden; bei schmalen Fenstern
startet sie eingeklappt. Animationen respektieren prefers-reduced-motion.
Anwendungslogik und IndexedDB-Schema des RC1 bleiben unverändert.

Installation: Backup exportieren, Server stoppen, vollständiges Paket in einen
neuen Ordner entpacken, Start-Vault.cmd ausführen. Für getrennte Abnahme ein
separates Browserprofil verwenden. Siehe V0.9.1-CHANGES.md und TESTING.md.

Die Abnahme des vorherigen RC1 wurde vom Maintainer als erfolgreich gemeldet.
Für v0.9.1 wurden 16 Node-Tests und acht Browser-Prüfgruppen mit simulierter
IndexedDB bestanden. Die neue Version muss noch nativ abgenommen werden.

Historische Hinweise zu RC1 (damaliger Stand):

MTG Vault v0.9.0 RC1 - Stability & Internationalization
========================================================
Noch nicht zur öffentlichen Veröffentlichung freigegeben.

UPDATE (vollständiges Paket, nicht nur HTML ersetzen)
1. Im bisherigen Browserprofil ein JSON-Backup exportieren und extern sichern.
2. Alten Node-Server mit Ctrl+C beenden, alle MTG Vault-Tabs schliessen.
3. RC1 in einen separaten Ordner entpacken. Nicht im Git-Repository ersetzen,
   bevor die Abnahme erfolgreich ist. Node.js LTS vorausgesetzt.
4. Start-Vault.cmd starten. Gleiche URL http://127.0.0.1:8765/ verwenden.
   Die Anwendung verwendet den bisherigen IndexedDB-Bestand. Änderungen im RC
   verändern diesen Bestand. Wer getrennt testen möchte, nutzt ein anderes
   Browserprofil und importiert dort ein Backup. Gleiches Profil und gleiche
   URL sind keine separate Testdatenbank!
5. DE / EN oben umschalten. Physische Kartensprache und Daten bleiben unverändert.
6. Abnahme gemäss V0.9-ACCEPTANCE.md und TESTING.md durchführen.

Änderungen: Workspace-Redesign, DE/EN UI (Restübersetzungen offen), indexierter
Deckabgleich, Bestandszählung und Sortierung optimiert, validierte Backup-
Wiederherstellung, Schreibsperre bei fehlerhaftem Datenbankstart, Rollback bei
fehlgeschlagenen ausgewählten Änderungen, Server-Härtung und Regressionstests.
Die IndexedDB-Schemaversion bleibt 1; Katalogcache bleibt am bisherigen Ort.

Sicherheitsgrenzen: 128 MiB CSV/TXT/JSON-Backup, 250'000 Bestands-/Deckzeilen
zusammen, 1'000'000 physische Exemplare, 1'000'000 Exemplare je Deck,
128 Ebenen der Lagerhierarchie, 2 GiB komprimierter/übertragener Katalog und
20 GiB dekodierter Katalog, 4 MiB je Katalogdatensatz. Grössere Datenbestände
können abgelehnt werden. Keine vollständige unabhängige Sicherheitsprüfung.

Tests: 16 Node-Tests bestanden, sieben Browser-Prüfgruppen mit simuliertem
IndexedDB bestanden. Browser-Navigation in Testumgebung durch Administrator-
richtlinie blockiert; realer Browser-/CSP-Integrationstest, Windows, Live-API
und vollständige Übersetzungsabdeckung noch offen. Siehe V0.9-ACCEPTANCE.md.

Ältere Versionshinweise:

MTG Vault v0.8.1 - Karteneigenschaften
====================================
Update von v0.8: Backup erstellen, Anwendung schliessen, HTML ersetzen
oder das vollständige ZIP entpacken. Gleiche Browseradresse verwenden.
Die bisherige IndexedDB und der lokale Katalog bleiben bestehen.

- Einzelbearbeitung: Bearbeiten in der Kartenmatrix oder Karteneigenschaften
  bearbeiten in der Einzelansicht. In der physischen Ansicht wird der
  angeklickte Steckplatz bearbeitet. Bei mehreren Exemplaren Menge wählen.
- Sammelbearbeitung: Mehrfachauswahl aktivieren, Exemplare markieren oder
  alle gefilterten auswählen, dann Auswahl bearbeiten. Nur angehakte
  Felder ändern sich; leere Werte entfernen Angaben. Stückzahlen und
  Aufbewahrungspositionen bleiben erhalten. Decklisten sind unabhängig.
- Deckansicht: Einzelbearbeitung oder Gefilterte Deckkarten bearbeiten.
- Sprache, Zustand, Set-Code, Sammlernummer und Oberfläche editierbar.
- Set-Wechsel ohne explizite Nummer entfernt die alte Sammlernummer;
  der Katalog sucht nach Name und Set. Bei mehreren Sammlernummern bleibt
  das Ergebnis offen. Sammlernummer für eindeutige Zuordnung ergänzen.
  Eine gemeinsame Sammlernummer darf nur für dieselbe Karte vergeben werden.
- Optional nach dem Speichern automatisch den lokalen Katalog abgleichen.
  Bei abweichenden Sprachbildern bleiben Bestands- und Bildsprache getrennt.
- Preise bleiben Referenzpreise, nicht zustandsspezifisch.
- Tests: Chromium mit Testkatalog und simulierter IndexedDB. Native
  Persistenz, Windows und Live-Katalog nicht abschliessend geprüft.

MTG Vault v0.8 - Organisation & Playtest Update
===========================================
Windows: Start-Vault.cmd starten; aktuelles Node.js LTS (mindestens 18) erforderlich.
http://127.0.0.1:8765/ im bisherigen Browserprofil öffnen.

UPDATE
1. In v0.7 ein JSON-Backup erstellen.
2. Alten Server beenden (Ctrl+C).
3. Das gesamte ZIP in einen neuen Ordner entpacken. Nicht nur HTML ersetzen:
   start.cjs wurde ebenfalls geändert.
4. Start-Vault.cmd starten und die bisherige Browseradresse verwenden.
5. Falls der Browserbestand nicht sichtbar ist, JSON-Backup wiederherstellen.
IndexedDB-Name und State-Version bleiben unverändert. Neue parentId-Felder sind optional.

KATALOG / PREISE
- Kartendaten laden oder Preise aktualisieren: Der lokale Server prüft Scryfall
  All Cards, lädt bei Bedarf die komprimierte Datei und hält sie auf Festplatte.
- Cache: %LOCALAPPDATA%\MTG-Vault\catalog (wenn nicht definiert: Benutzerordner).
- Erster Download kann mehrere hundert MB betragen. Folgende Klicks verwenden
  den bereits geladenen Katalog; maximal einmal täglich auf Aktualität prüfen.
- Fortschritt in MB beim Download, anschliessend lokaler Kartenabgleich.
- Bei einem Fehler wird ein vorhandener alter Katalog verwendet und als alt markiert.
  Ohne Cache kann die bekannte manuelle Bulk-Datei weiterhin importiert werden.
- Abbrechen stoppt den Abgleich im Browser; ein bereits gestarteter Server-Download
  kann zum Aufbau des Caches weiterlaufen, solange der lokale Server läuft.
- Cardmarket (EUR) und TCGplayer (USD) aus Scryfall; Umrechnung per EZB-Tageskurs.
  Gleichgewichteter Durchschnitt sowie Minimum und Maximum der verfuegbaren
  Quellen pro Druckvariante und Finish. Kein echtes Angebotspreisband.
  Fehlende Werte werden ausgeschlossen; mit einer Quelle gilt deren Wert.
  Bei fehlendem Wechselkurs: letzter verfuegbarer Kurs oder nur Cardmarket.
  Preise aktualisieren laedt auch den Wechselkurs; Cache: eur-usd.json.
  Keine sprach-/zustandsspezifischen Angebote, keine Versandkosten.
- Bilder weiterhin online. Keine Browser-Live-Sammelabfragen im Standardabruf.

DECK
- Commander in der Deckübersicht aus dem Mainboard auswählen oder auf einer
  Kartenkachel "Als Commander" wählen. Jeweils ein Exemplar wird verschoben.
- Partner-Commander bleiben erhalten; "Commander lösen" verschiebt den Eintrag
  zurück. Kein automatischer Legalitätscheck.
- Commander zuerst in allen Sortierungen, eigene Gruppe in gruppierten Ansichten.
- Typanzahlen beziehen sich auf Mainboard, Mehrfachtypen werden einmal klassifiziert.

AUFBEWAHRUNG
- In einer Box "+ Unterbox / Binder" wählen oder beim Bearbeiten eine übergeordnete
  Box auswählen. Eine Box kann weitere Boxen und Binder enthalten.
- Box-Matrix beinhaltet Unterordner, physische Box-Ansicht zeigt direkte Positionen.
- Verschieben einer kompletten Box verschiebt auch alle Unterordner.
- Binder: Doppelseiten; Position per Nummer wählen und auf andere Nummer klicken.
  Box: perspektivische Registeransicht. CSS-3D, keine echte 3D-Engine.

GOLDFISHING
- Ziehen auf eine andere Zone verschiebt Karte. Ziehen auf eine Spielfeldkarte
  legt sie an (manuell, keine Regelvalidierung); Lösen trennt Verknüpfung.
- +/- auf Spielfeldkarte: Marker wählen (+1/+1, Eile, eigene etc.) und hinzufügen.
  Auf Marker klicken verringert Anzahl. Rückgängig unterstützt Marker/Verknüpfungen.
- Karten per Lupe vergrössern. Kartengrösse kann geändert werden. Das Spielfeld
  bleibt im Fenster, grosse Zonen können intern scrollen.

TESTS
Chromium mit simulierten Kartendaten, GZIP-Import und simulierter IndexedDB:
Commander, Typgruppierung, Unterbox, Baumtransfer, Binder-Doppelseite,
Drag-and-drop-Anlegen, Marker und Undo. Node-Integration mit simulierten
Scryfall-Antworten: Download, Cache-Wiederverwendung, Altbestand-Fallback bei 429.
Live-Scryfall, Windows und echte Browserpersistenz nicht abschliessend verifiziert.

NEU IN V0.8
- Box-Matrix: Box inkl. Unterboxen oder nur direkt abgelegte Karten auswaehlen.
  Mehrfachauswahl -> Auswahl verschieben -> Ziel anhand des kompletten Pfads.
  Komplette Binder/Boxen: Zielsammlung und Zielbox waehlen, auch innerhalb
  derselben Sammlung. Eine Box kann nicht in ihren eigenen Unterbaum verschoben werden.
- Untertypfilter aus Scryfall-Typzeilen, z.B. Engel / Angel, Legendary Creature,
  Ausruestung; mit weiteren Filtern kombinierbar.
- Infinite Scroll separat je Matrix- und physischer Ansicht ein-/ausschalten.
  Matrizen laden je 60 Eintraege; Boxen abschnittsweise, Binder doppelseitenweise.
  Bei ausgeschaltetem Scrollen werden auch Decks seitenweise angezeigt.
- Goldfishing: Bibliothek durchsuchen, Karten markieren, Zielzone waehlen,
  Auswahl uebernehmen und Rest mischen. Ohne Auswahl mischen oder abbrechen.
  Bibliothek-oben legt die gewaehlten Karten nach dem Mischen oben ab.
  Der gesamte Vorgang ist per Undo umkehrbar. Keine Regelvalidierung.

V0.8 TESTS
Chromium mit simuliertem Scryfall-Katalog/FX und simulierter IndexedDB:
Preisberechnung normal/foil, Angel/Legendary-Creature-Filter, Kartenverschiebung
in Unterbox, Bindertransfer innerhalb Sammlung, Zyklenschutz, Scroll-Umschaltung
Matrix/Box, ansichtsspezifische Einstellungen, Bibliothekssuche + Undo.
Node-Integration: Katalogdownload/Cache/429-Fallback sowie FX-XML/Cache/Fallback
mit simulierten Antworten. Live-API, native Windows-Ausfuehrung und echte
IndexedDB-Persistenz nicht verifiziert.
