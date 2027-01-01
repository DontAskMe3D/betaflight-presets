# Meine Betaflight-Presets

> Persönliche Einstellungen für meine eigenen Drohnen, nicht als Empfehlung gedacht. Nutzung auf eigene Gefahr.

Standardeinstellungen für neue Drohnen.
Erstellt aus Backups mit Betaflight 4.4, 4.5 und 2025.12. Für 2026.12 am Quellcode geprüft, aber noch nicht komplett auf einer Drohne getestet.

**Alle Einstellungen und die Preset-Auswahl zum Nachschlagen: [EINSTELLUNGEN.md](EINSTELLUNGEN.md)**

## Die Presets

Einmalig im Configurator unter **Presets → Preset Sources** eine Quelle anlegen: URL `https://github.com/DontAskMe3D/betaflight-presets`, Branch `main`, dann aktivieren. Klappt nur, solange das Repo öffentlich ist.
Danach nach **Grins** suchen. Es erscheinen nur wenige Presets, sortiert nach Kategorie:

| Preset | Inhalt | Vorausgewählt |
| --- | --- | --- |
| **1 Race 5 Zoll, alles auf einmal** | Komplettes Setup für 5-Zoll-Racer mit HDZero, ohne GPS | Ja, alles Nötige |
| **2 Rates und Gaskurve** | RACING, FREESTYL, CINEMA, andere Rates, Gaskurve | Nein |
| **3 Schalter, GPS und Flugmodi** | Schalter, Rückkehr, Höhe und Position halten, Launch Control, Turtle, Lap Timer | Nein |
| **4 OSD und Video** | HDZero, VTX-Tabelle, OSD-Layouts, Warnungen, GPS-Anzeigen | Nein |
| **5 Motoren und Tuning** | DShot, Props out, Dynamic Idle, Akku-Ausgleich, Chirp und Autotune | Nein |

**In den Presets 2 bis 5 wird nur geändert, was du anhakst.**

Mit Betaflight 4.4 und 4.5 sind es nur zwei: **1 Race 5 Zoll (bis 4.5)** und **2 Alles zum Ankreuzen (bis 4.5)**.

## Neue Drohne einrichten

1. Backup machen (`diff all` in der CLI) und in `drohnen/` ablegen.
2. 5-Zoll-Racer mit HDZero ohne GPS: Preset 1 laden, fertig. Alle anderen: Presets 2 bis 5 nacheinander öffnen und anhaken, was die Drohne haben soll.
3. Von Hand einstellen: Ports, Empfänger, Board-Ausrichtung, Akkuwerte, Motoren, Tune.
4. **Ohne Propeller** Schalter, Failsafe, Motorreihenfolge und Drehrichtung prüfen.

Die Preset-Dateien nicht in die CLI kopieren, dort wären alle Varianten gleichzeitig aktiv. Ohne Internet gehen einzelne Dateien aus `presets/bausteine/`.

## Race-Drohnen: ein Preset für alle

**Grins - 1 Race 5 Zoll** gibt es für 2025.12 und 2026.12 und einmal für Firmware bis 4.5. Beide richten jeden 5-Zoll-Racer mit HDZero gleich ein. Alles Nötige ist schon angehakt: Schalter, drei Rate-Profile (RACING = MCK), Race-Gaskurve, OSD und VTX-Tabelle.

- **Gaskurve:** `thr_mid = 25`, `thr_expo = 65`, ab 2025.12 zusätzlich `thr_hover = 25`. Fehlt der letzte Wert, kommt das Gas schon bei wenig Knüppel viel zu stark.
- **Bleibt unberührt:** Ports, Empfänger, Ausrichtung, Motoren, Akku, Filter und PID-Tune.
- **Alte Schalter werden gelöscht**, auch Chirp. Chirp bei Bedarf danach in "5 Motoren und Tuning" anhaken.
- **Nicht für** GPS-Drohnen, Whoops oder schwache Drohnen.
- **Passt vermutlich zu:** NeutronRC F435 SE und den Archiv-Modellen Foxeer Caesar, Foxeer Caesar V2 und Switchback Pro (alle 5 Zoll mit HDZero). Vorher prüfen, ob die Hardware noch stimmt. Noch auf keiner Drohne geladen.
- **OSD:** Das Standard-Layout ist im Race-Preset schon angehakt. Bei allen anderen HDZero-Drohnen in "4 OSD und Video" **Standard mit Warnungen** wählen. Es ersetzt die alten Layouts, die bleiben nur zur Auswahl.
- **Für Agenten:** Einen 5-Zoll-Racer mit HDZero immer mit diesem Preset einrichten und danach `get thr_` in allen drei Rate-Profilen zurücklesen.

## Drohnen mit GPS

In **3 Schalter, GPS und Flugmodi** die Belegung **Mit GPS** wählen, in **4 OSD und Video** die GPS-Anzeigen anhaken.

- **Rückkehr:** liegt auf AUX2 unten, der Pit Mode auf AUX2 Mitte. Nicht in der Mitte stehen lassen, sonst ist das Bild fast weg. Erst per Schalter über freiem Feld testen, dann bei Funkverlust "automatisch zurück" wählen.
- **Kompass:** erst benutzen, wenn die Richtung geprüft ist.
- **OSD:** Ein neues Layout löscht alle alten Anzeigen, die GPS-Anzeigen deshalb gleich mit anhaken. Sie liegen in den Zeilen 2 bis 5 und passen zu allen Layouts.
- **Nicht im Preset:** Ports, Ausrichtung, Akku, Schwebegas, Filter und PID-Tune. Die sind bei jeder Drohne anders.

## Rates: drei Profile auf jeder Drohne

In **2 Rates und Gaskurve** schreibt der Haken "Alle drei Profile" alle auf einmal. Im Race-Preset ist er schon gesetzt.

| Profil | Name | Werte | Stand |
| --- | --- | --- | --- |
| 1 | RACING | [MinChan Kim (MCK)](https://github.com/betaflight/firmware-presets/pull/99): 747/600/533 Grad/s, Betaflight-Rates | Bisherige Rates, geflogen |
| 2 | FREESTYL | Actual, Mitte 180, max. 1000, Expo 0.70, nach [Oscar Liang](https://oscarliang.com/switch-rateprofile-betaflight/) | Nicht geflogen |
| 3 | CINEMA | [Alex Vanover](https://github.com/betaflight/firmware-presets/pull/96), FPV-Pilot im Film [Ambulance](https://dronexl.co/2022/04/06/how-the-fpv-drone-shots-ambulance/): Mitte 200, max. 488 Grad/s, Betaflight-Rates | Nicht geflogen |

- **Umschalten im OSD:** unscharf, Gas Mitte, Gier links, Nick vor. Dann unter **PROFILE** den Punkt **RATE PROF** ändern und speichern.
- **Umschalten am Sender:** Betaflight-Lua-Skript, Seite **Profiles**, Feld **Rate Profile**. Dort stehen nur Nummern, keine Namen. Nur 1 bis 4 benutzen, am besten am Boden.
- **Gaskurve:** in allen drei Profilen gleich einstellen, sonst verschiebt sich beim Wechsel der Schwebepunkt. Die Haken dafür stehen im selben Preset. Für Race-Drohnen empfohlen: 25 / 25 / 65 (`thr_mid` / `thr_hover` / `thr_expo`), dieselben Werte wie im offiziellen Preset Karate Race für 6S.
- **Achtung bei alten Gaskurven:** Ab 2025.12 gehört `thr_hover` dazu und steht ab Werk auf 50. Mit `thr_mid = 25` allein geben 25 % Knüppel schon 50 % Gas. So steht es noch im alten Backup der NeutronRC F435 SE, die Chirp-Startdatei ist korrigiert. Vor dem Flug `get thr_` prüfen: `thr_hover` sollte dort 25 sein.
- **Andere Werte:** Frühere eigene Rates, die bisherigen sehr sanften Cinema-Rates (Mitte 20, max. 500), Mobula8 und eine Cinematic-Variante nach Oscar Liang sind im selben Preset zum Ankreuzen.

## Zusatzfunktionen zum Ankreuzen

Sie stehen in den Presets 3 und 5, sind **nicht vorausgewählt und noch nicht geflogen**. Bis 4.5 gibt es nur Launch Control, Lap Timer, Dynamic Idle und Akku-Ausgleich.

| Funktion | Was sie macht | Ab | Braucht |
| --- | --- | --- | --- |
| Höhe halten | AUX2 Mitte hält die Höhe | 2025.12 | Barometer oder GPS, passendes Schwebegas |
| Position halten | AUX2 Mitte hält Ort und Höhe | 2025.12 | GPS, geprüfte Lage und Kompass, Schwebegas |
| Launch Control | AUX2 Mitte hält am Start bis zu 30° | 4.4 | Acro, Drohne **ohne** GPS-Belegung auf AUX2 |
| Turtle mit Autostopp | Motoren stoppen, sobald sie richtig liegt | 2025.12 | Beschleunigungssensor kalibriert |
| Turtle ohne neues Armen | Zurückschalten und weiterfliegen, Motoren bleiben scharf | 2025.12 | wie oben |
| GPS Lap Timer | Rundenzeiten im OSD | 4.5 | GPS, Custom Define `GPS_LAP_TIMER` |
| Dynamic Idle 3500 | Weniger Aussetzer bei Gas null | 4.4 | Bidirektionales DShot, 5 Zoll |
| Akku-Ausgleich | Gleiches Fluggefühl bis zum Akkuende | 4.4 | Zellspannung im OSD |

Firmware bauen: Für Höhe und Position halten in 2025.12 die Optionen `ALTITUDE_HOLD` und `POSITION_HOLD` wählen. In 2026.12 kommen sie mit GPS Rescue mit.

**Wegpunkte und Autopilot sind absichtlich nicht dabei.** Laut [Release Notes 2026.6](https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes) sind sie nur simuliert und nicht flugreif.

### AUX2 bei Drohnen mit GPS

| Stellung | Unscharf | Im Flug |
| --- | --- | --- |
| Oben | Volles Videosignal | Normal |
| Mitte | Pit Mode | Position oder Höhe halten |
| Unten | Rückkehr gewählt | Rückkehr (GPS Rescue) |

- **Nur mit AUX2 oben armen.** In der Mitte sperrt Betaflight das Armen, wenn Höhe oder Position halten dort liegt.
- **Nach dem Hochschalten kurz warten und das Bild prüfen**, erst dann armen. Im Flug lässt sich der Pit Mode nicht mehr ausschalten.
- **Vor dem Disarmen AUX2 nach oben.** Sonst geht der Pit Mode an und das Videosignal wird schwach, schlecht beim Suchen nach einem Absturz.
- Auf dem Weg nach unten zur Rückkehr wird Position halten kurz gestreift.

Bei Drohnen **ohne GPS** liegt Launch Control auf AUX2 Mitte und der Pit Mode auf AUX2 unten.

## GPS-Drohnen ohne 8 Satelliten armen

GPS-Drohnen lassen sich auch ohne 8 Satelliten armen (`gps_rescue_allow_arming_without_fix = ON`). Laut Quellcode von 2025.12.1 und 2026.12.1 gilt dann:

- **Kein Startpunkt:** Er wird nur beim Armen gesetzt. Kommen die Satelliten erst im Flug dazu, gibt es trotzdem keine Rückkehr. Abhilfe: landen, disarmen, neu armen.
- **Hinweis im OSD:** In 2026.12 steht nach dem Armen etwa 5 Sekunden "RESCUE N/A".
- **AUX2 in diesem Flug nicht nach unten.** Der Schalter bleibt aktiv, Betaflight nimmt dann das Gas weg oder schaltet die Motoren ab. Passiert es doch: sofort zurück nach oben.
- **Flywoo:** Dort steht `gps_rescue_sanity_checks = RESCUE_SANITY_ON`. Mit Barometer sinkt sie dann laut Quellcode langsam, statt zu fallen. Unter etwa 7 m können die Motoren trotzdem ausgehen. Nicht unter 2025.12 übernehmen, dort schaltet diese Einstellung die Motoren ab.
- **Failsafe:** Mit GPS-RESCUE und ohne Startpunkt gibt es bei Funkverlust auch keine Rückkehr.

## Welche Drohne kann was?

Stand der Backups vom Dezember 2026. ✔ passt, ✖ passt nicht, ⚠ erst prüfen.

| Drohne | Firmware | GPS | Kompass | Barometer | Blackbox-Speicher |
| --- | --- | --- | --- | --- | --- |
| Flywoo F745 GPS | 2026.12.1 | Ja | Verbaut, aus | Verbaut | 16 MB |
| HDZero AIO5 65 mm | 2026.12.2, ELRS 4 | Nein | Nein | Nein | Nicht erkannt |
| HDZero AIO5 75 mm | 2026.12.2, ELRS 4 | Nein | Nein | Nein | Nein |
| NeutronRC F435 SE | 2026.12.1 | Nein | Nein | Aus | Ja, Größe prüfen |
| NeutronRC F435 Mini | 2025.12.1 | Ja | Nicht eingerichtet | Aus | Ja, Größe prüfen |
| Crazybee F4 | 4.5.0 | Nein | Nein | Nein | Ja, Größe prüfen |
| JHEF405 Pro | 4.4.1 | Nein | Nein | Prüfen | Ja, Größe prüfen |
| Mobula8 | 4.4.3 | Nein | Nein | Aus | Prüfen |

| Drohne | 3 Rate-Profile | Höhe halten | Position halten | Launch Control | Turtle neu | Lap Timer | Dynamic Idle 3500 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Flywoo F745 GPS | ✔ | ✔ | ⚠ erst Kompass prüfen | ✖ AUX2 belegt | ✔ | ⚠ Build-Option | ⚠ Propellergröße |
| HDZero AIO5 65 mm | ✔ | ✖ | ✖ | ✔ | ✔ | ✖ | ✖ Whoop, Tune setzt 10000 |
| HDZero AIO5 75 mm | ✔ | ✖ | ✖ | ✔ | ✔ | ✖ | ✖ Whoop |
| NeutronRC F435 SE | ✔ | ✖ | ✖ | ✔ | ✔ | ✖ | ✔ |
| NeutronRC F435 Mini | ✔ | ⚠ liegt schon auf AUX2 oben | ⚠ liegt schon auf AUX2 oben, ohne Kompass | ✖ AUX2 belegt | ✔ | ⚠ Build-Option | ⚠ prüfen |
| Crazybee F4 | ✔ | ✖ | ✖ | ✔ | ✖ erst Update | ✖ | ✖ Whoop |
| JHEF405 Pro | ✔ | ✖ | ✖ | ✔ | ✖ erst Update | ✖ | ⚠ prüfen |
| Mobula8 | ✔ | ✖ | ✖ | ⚠ andere Schalter | ✖ erst Update | ✖ | ✖ Whoop |

- **NeutronRC F435 Mini:** benutzt andere Mode-Plätze. In Preset 3 zusätzlich "Alle alten Schalter vorher loeschen" anhaken, sonst mischen sich alte und neue Belegung. AUX2 oben ist dort heute Position halten, das ändert sich dann.
- **Mini, wichtig:** Im Backup fliegt sie bei Funkverlust automatisch zurück, schon ab 5 Satelliten und ohne Kompass. Bitte vor dem nächsten Flug prüfen.
- **HDZero AIO5 mit ELRS 4:** Firmware mit dem Custom Define `ELRSV4` bauen. Ab 2026.12 liegt die Sensor-Lage fest, deshalb kommen zu `align_board_yaw` 90 Grad dazu: 65 mm von 45 auf 135. Bei der 75 mm war schon der alte Wert 135 falsch, richtig ist dort 45. Deshalb nach jeder Umstellung den Kipptest machen. In Presets nie eine CRSF-Option wählen, der Empfänger sitzt im Board.
- **Mobula8:** hat eine eigene Schalterbelegung, im Preset "Alles zum Ankreuzen (bis 4.5)" die Belegung "Mobula8" wählen.
- **Modelle aus dem Archiv:** Drei Rate-Profile passen ab 4.4 immer. Für den Rest zählen Firmware, GPS und Sensoren aus den Tabellen oben. Vorher ein frisches Backup machen.

## Noch zu testen

Am Boden, **ohne Propeller**:

- [ ] Rate-Profil im OSD-Menü und per Lua wechseln, Name prüfen
- [ ] Alle Schalter im Modes-Tab, Failsafe durch Ausschalten des Senders
- [ ] AUX2 Mitte: Armen muss gesperrt sein (Höhe oder Position halten)
- [ ] Pit Mode an und aus, Bild nach dem Hochschalten
- [ ] Launch Control: AUX2 Mitte, dann armen, Anzeige im OSD prüfen
- [ ] Lage im 3D-Bild und Kompassrichtung

Im Flug, freies Feld, ein Punkt nach dem anderen:

- [ ] FREESTYL und CINEMA vorsichtig ausprobieren
- [ ] Turtle mit Autostopp auf Gras
- [ ] Höhe halten in ein paar Metern Höhe, bis nichts mehr springt
- [ ] Danach Position halten, Daumen an AUX2
- [ ] Rückkehr kurz per Schalter, erst danach die automatische Rückkehr
- [ ] Launch Control mit viel Abstand
- [ ] Lap Timer: Tor setzen und drei Runden fliegen

## Neue Drohne mit Chirp und Autotune tunen

Ab Betaflight 2026.12, Firmware mit der Option **Chirp** bauen.

1. In **5 Motoren und Tuning** unter "Chirp und Autotune" den passenden PID-Loop anhaken.
2. Blackbox-Speicher leeren.
3. In Acro fliegen, alles in einem Flug ohne Disarm: AUX4 oben, 20 Sekunden warten, AUX4 aus. Dreimal, für Roll, Pitch und Yaw.
4. Log im Tab **Autotune** laden und die Werte übernehmen.
5. Im selben Preset "Fertig: nach dem Autotune aufraeumen" wählen und ein Backup in `drohnen/` ablegen.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `presets/*.txt` | Die Presets, die im Configurator erscheinen |
| `presets/bausteine/` | Einzelteile, aus denen die Presets bestehen. Erscheinen nicht im Configurator |
| `drohnen/` | Vollständige Backups je Drohne, inklusive Tune |
| `index.json` | Liste für den Configurator, wird automatisch erzeugt |

## Etwas ändern

Datei in `presets/` bearbeiten und pushen, das geht auch direkt auf GitHub. Eine GitHub Action erneuert danach `index.json`.
Lokal: `node tools/index.mjs`

**Übersichtlich halten:** Neue Funktionen als Haken in ein vorhandenes Preset einbauen, kein neues Preset anlegen. Der Configurator erkennt Haken nur in der Preset-Datei selbst, nicht in Bausteinen, und jeder Haken-Name darf je Datei nur einmal vorkommen. `tools/index.mjs` prüft beides.

## Backups in `drohnen/`

- Nur für genau diese Drohne gedacht. Sie setzen zuerst alles auf Standard zurück.
- Endet die Datei nicht mit `save`, muss das nach dem Einfügen in die CLI noch eingegeben werden.
- Vor dem Hochladen `mcu_id`, `expresslrs_uid` und Koordinaten (`gps_lap_timer_gate_lat`, `gps_lap_timer_gate_lon`) entfernen. Die UID gehört zur Bindung zwischen Sender und Empfänger.
