# Projektnotizen

Isometrisches Achterbahn-Puzzle für den Browser. Quellen in `hb4/`, gebaut zu einer einzigen `index.html`. Spielbeschreibung: README.md.

## Regeln
- Deutsch, kurz. Erst Vorschlag, gebaut wird nach ausdrücklicher Freigabe. Keine ungefragten „X oder Y?“-Rückfragen. Annahmen als offen kennzeichnen.
- Nach jeder Änderung: bauen, testen, dann melden – mit Ergebnis und Testliste (5 Punkte).
- Keine Namen, Marken, Figuren oder Grafiken fremder Spiele, Parks oder Firmen in Code, Texten, Doku oder Commits. Grafik und Ton nur per Code, keine externen Dateien, keine Tracker; Spielstand nur in localStorage.
- Im Spiel „Level“, nicht „Rätsel“; keine Wörter mit „Jagd“. Englische Begriffe (Splash, Booster) sind in Ordnung.

## Befehle
- `npm install` (einmalig), bauen: `cd hb4 && python3 build.py` → `../index.html` (wird committet, GitHub Pages).
- Alle Tests: `npm test` (`alletests.js`, drei gleichzeitig), mit langem Tipp-Test `npm run test:voll`. Einzeln in `hb4/`, z. B. `node parktest.js`; `test3.js`/`tipptest.js` nehmen Level-Nummern. Auf GitHub laufen sie bei jedem Push (`.github/workflows/tests.yml`). Bildbögen: `figurtest.js`, `loopsicht.js`, `corksheet.js`. Ausgabe in `hb4/out/`.
- Level neu erzeugen: `node phase2.js k3-2` (Kapitel 1–4) oder `node kapitel5.js k5-2`, danach `node addsols.js`.

## Aufbau
- `logic.js`: Teile (`KINDS`, `ORDER`), Physik (`D`, `FRIC`, `effect`), Löser, Tipp, Bewertung (`judge`, Flaggen), Kreuzung (`crossOK`, nur bei `level.cross`, dort Pflicht).
- `render.js`: Gelände, Strecke, Looping (Tiefe `LK`), Korkenzieher (`CK`, `drawCorkSeg`), Wagen (`CAR`, `rider`), Gäste (`guest`), Sprechblasen (`RSYM`).
- `template.html`: Oberfläche, Texte (`INFO`, `KURZ`), Icons (`pieceIcon`), Abzeichen (`BADGES`), Weiterfahrt (`lap`), Safe-Area (`#sa`).
- `fx.js` (Staub, Konfetti, Fahrtwind, Feuerwerk), `park.js` (Freischaltungen, Bauten, Wagenfarben), `parkui.js` (Parkansicht).
- `sound.js` (WebAudio), `genb.js` (Zufallslevel), `levels.json`, `pool.json` (Rückfall, alte Teile), `station_*.json` (fertige Stationsgrafik).

## Festgelegt
- Physik: Lifthill-Gipfel Schwung 1,0; Looping braucht 2,6, Korkenzieher 2,0; ohne Schwung rollt der Zug zurück.
- Looping: Tropfenform, seitlicher Versatz 0,35. Korkenzieher: Heartline Roll über zwei Felder.
- Stationen je Landschaft: Wiese B1, Winter A2, Wüste D1, Küste C1.
- Icons: breites Band ohne Querstriche, Pfeile für Anstieg/Abfahrt, Looping als Seitenansicht, Korkenzieher als Drehung um Mittelrohr. Schwellen auf der Strecke im Park bleiben.
- Zeichnen: Farben werden vorab auf die Palette gelegt (`snap`, Direktmodus `Q`), kein `getImageData` je Bild; Streckenschichten liegen im Speicher (`makeStatic`), Dekor in einem Vorratsbild. Oberfläche auf eigener Ebene, höchstens alle 90 ms neu. Fahrt mit voller Bildrate, Bauen mit 30 Bildern/s.
- Tageszeit nach Geräteuhr (morgen 6–10, Tag 10–17, Abend 17–20, sonst Nacht), Kapitel 5 immer nachts (`tod`).
- Wagen im Park wählbar, Standard cremeweiß (nicht Streckenfarbe). Ergebnisfenster mittig. Köpfe folgen der Fahr-/Laufrichtung (`head`, face f/b/l/r): Schlange von hinten, Fahrgäste je nach Richtung.
- Texte: ganze Sätze, kein Slogan im Menü, „generiert“ statt „erzeugt“.
- Kreuzungen nur in Kapitel 5: Gerade am Boden unter einer Geraden ab Höhe 3, Pflicht für den Erfolg.
- Steuerung bleibt bis zu einem möglichen Handheld-Port unverändert.
- Offline: `hb4/sw.js` (wird beim Bauen nach `../sw.js` kopiert) speichert die Seite; Antwort aus dem Speicher, Aktualisierung still im Hintergrund, keine Hinweise im Spiel. Nur über http/https (GitHub Pages), nicht im claude.ai-Artifact. Test: `offlinetest.js`.

## Offen
- iPhone: zusätzlicher Abstand oben (24 px bei Notch) und Offline-Start auf echtem Gerät prüfen.
- Bildrate auf echtem iPhone messen.
- Ideen: Level des Tages, Spielstand sichern, Strecke nach Scheitern behalten, Steilabfahrt, Tunnel.
- Senioren-Gruppe ist mit den aktuellen Teilen nicht lösbar.
- `pool.json` hat keinen Generator mehr.

## Veröffentlichen
`index.html` über GitHub Pages oder als Inhalt des claude.ai-Artifacts (nur in claude.ai möglich).
