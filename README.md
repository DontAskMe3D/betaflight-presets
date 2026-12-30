# Meine Betaflight-Presets

> Persönliche Einstellungen für meine eigenen Drohnen, nicht als Empfehlung gedacht. Nutzung auf eigene Gefahr.

Standardeinstellungen für neue Drohnen.
Erstellt aus Backups mit Betaflight 4.4, 4.5 und 2025.12. Für 2026.12 am Quellcode geprüft, aber noch nicht komplett auf einer Drohne getestet.

**Alle Einstellungen und die Preset-Auswahl zum Nachschlagen: [EINSTELLUNGEN.md](EINSTELLUNGEN.md)**

## Neue Drohne einrichten

Am einfachsten über den Configurator, siehe unten. Ohne Internet geht es auch über die CLI:

1. Backup machen (`diff all` in der CLI) und in `drohnen/` ablegen.
2. Gewünschte Dateien aus `presets/bausteine/` öffnen und den Inhalt nacheinander in die CLI kopieren.
   Bei Modes, Rates und OSD-Layout jeweils nur eine Variante nehmen.
3. `save` eingeben.
4. Von Hand einstellen: Ports, Empfänger, Board-Ausrichtung, Akkuwerte, Motoren, Tune.
5. **Ohne Propeller** Schalter, Failsafe, Motorreihenfolge und Drehrichtung prüfen.

`presets/standard_setup.txt` nicht in die CLI kopieren. Die Datei verweist nur auf die Bausteine und funktioniert nur als Preset-Quelle.

## Direkt im Configurator laden

Einmalig unter **Presets → Preset Sources** eine Quelle anlegen: URL `https://github.com/DontAskMe3D/betaflight-presets`, Branch `main`, dann aktivieren.
Danach nach **Grins** suchen. Klappt nur, solange das Repo öffentlich ist.

## Race-Drohnen: ein Preset für alle

**Grins - Race 5 Zoll** (ab 2025.12) und **Grins - Race 5 Zoll (bis 4.5)** richten jeden 5-Zoll-Racer mit HDZero gleich ein. Alles Nötige ist schon angehakt: Schalter, drei Rate-Profile (RACING = MCK), Race-Gaskurve, OSD und VTX-Tabelle.

- **Gaskurve:** `thr_mid = 25`, `thr_expo = 65`, ab 2025.12 zusätzlich `thr_hover = 25`. Fehlt der letzte Wert, kommt das Gas schon bei wenig Knüppel viel zu stark.
- **Bleibt unberührt:** Ports, Empfänger, Ausrichtung, Motoren, Akku, Filter und PID-Tune.
- **Alte Schalter werden gelöscht**, auch Chirp. Chirp bei Bedarf danach über "Grins - Chirp und Autotune vorbereiten" laden.
- **Nicht für** GPS-Drohnen, Whoops oder schwache Drohnen.
- **Passt vermutlich zu:** NeutronRC F435 SE und den Archiv-Modellen Foxeer Caesar, Foxeer Caesar V2 und Switchback Pro (alle 5 Zoll mit HDZero). Vorher prüfen, ob die Hardware noch stimmt. Noch auf keiner Drohne geladen.
- **Für Agenten:** Einen 5-Zoll-Racer mit HDZero immer mit diesem Preset einrichten und danach `get thr_` in allen drei Rate-Profilen zurücklesen.

## Baukasten für 2026.12

**Grins - Baukasten 2026.12 (auch 2025.12)** enthält alles zum Ankreuzen: Racing- oder Stick-OSD, GPS, Rückkehr (GPS Rescue), GPS-Anzeigen und Chirp.

- **Rückkehr:** liegt auf AUX2 unten, der Pit Mode auf AUX2 Mitte. Nicht in der Mitte stehen lassen, sonst ist das Bild fast weg. Erst per Schalter über freiem Feld testen, dann "Bei Funkverlust automatisch zurück" einschalten.
- **Kompass:** erst benutzen, wenn die Richtung geprüft ist.
- **OSD:** Die GPS-Anzeigen liegen in den Zeilen 2 bis 5 und passen zu allen drei Layouts.
- **Nicht im Preset:** Ports, Ausrichtung, Motoren, Akku, Filter und PID-Tune. Die sind bei jeder Drohne anders.

## Rates: drei Profile auf jeder Drohne

**Grins - Rates-Auswahl** (ab 4.4) schreibt alle drei auf einmal. Im Baukasten und im Standard-Setup sind sie schon angehakt.

| Profil | Name | Werte | Stand |
| --- | --- | --- | --- |
| 1 | RACING | [MinChan Kim (MCK)](https://github.com/betaflight/firmware-presets/pull/99): 747/600/533 Grad/s, Betaflight-Rates | Bisherige Rates, geflogen |
| 2 | FREESTYL | Actual, Mitte 180, max. 1000, Expo 0.70, nach [Oscar Liang](https://oscarliang.com/switch-rateprofile-betaflight/) | Nicht geflogen |
| 3 | CINEMA | [Alex Vanover](https://github.com/betaflight/firmware-presets/pull/96), FPV-Pilot im Film [Ambulance](https://dronexl.co/2022/04/06/how-the-fpv-drone-shots-ambulance/): Mitte 200, max. 488 Grad/s, Betaflight-Rates | Nicht geflogen |

- **Umschalten im OSD:** unscharf, Gas Mitte, Gier links, Nick vor. Dann unter **PROFILE** den Punkt **RATE PROF** ändern und speichern.
- **Umschalten am Sender:** Betaflight-Lua-Skript, Seite **Profiles**, Feld **Rate Profile**. Dort stehen nur Nummern, keine Namen. Nur 1 bis 4 benutzen, am besten am Boden.
- **Gaskurve:** in allen drei Profilen gleich einstellen, sonst verschiebt sich beim Wechsel der Schwebepunkt. Dafür gibt es eigene Presets ("Grins - Gaskurve"). Für Race-Drohnen empfohlen: 25 / 25 / 65 (`thr_mid` / `thr_hover` / `thr_expo`), dieselben Werte wie im offiziellen Preset Karate Race für 6S.
- **Achtung bei alten Gaskurven:** Ab 2025.12 gehört `thr_hover` dazu und steht ab Werk auf 50. Mit `thr_mid = 25` allein geben 25 % Knüppel schon 50 % Gas. So steht es noch im alten Backup der NeutronRC F435 SE, die Chirp-Startdatei ist korrigiert. Vor dem Flug `get thr_` prüfen: `thr_hover` sollte dort 25 sein.
- **Andere Werte:** Frühere eigene Rates, die bisherigen sehr sanften Cinema-Rates (Mitte 20, max. 500), Mobula8 und eine Cinematic-Variante nach Oscar Liang sind in der Rates-Auswahl zum Ankreuzen.

## Zusatzfunktionen zum Ankreuzen

Alle sind im Baukasten und als einzelnes Preset da, **nicht vorausgewählt und noch nicht geflogen**.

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
| NeutronRC F435 SE | 2026.12.1 | Nein | Nein | Aus | Ja, Größe prüfen |
| NeutronRC F435 Mini | 2025.12.1 | Ja | Nicht eingerichtet | Aus | Ja, Größe prüfen |
| Crazybee F4 | 4.5.0 | Nein | Nein | Nein | Ja, Größe prüfen |
| JHEF405 Pro | 4.4.1 | Nein | Nein | Prüfen | Ja, Größe prüfen |
| Mobula8 | 4.4.3 | Nein | Nein | Aus | Prüfen |

| Drohne | 3 Rate-Profile | Höhe halten | Position halten | Launch Control | Turtle neu | Lap Timer | Dynamic Idle 3500 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Flywoo F745 GPS | ✔ | ✔ | ⚠ erst Kompass prüfen | ✖ AUX2 belegt | ✔ | ⚠ Build-Option | ⚠ Propellergröße |
| NeutronRC F435 SE | ✔ | ✖ | ✖ | ✔ | ✔ | ✖ | ✔ |
| NeutronRC F435 Mini | ✔ | ⚠ liegt schon auf AUX2 oben | ⚠ liegt schon auf AUX2 oben, ohne Kompass | ✖ AUX2 belegt | ✔ | ⚠ Build-Option | ⚠ prüfen |
| Crazybee F4 | ✔ | ✖ | ✖ | ✔ | ✖ erst Update | ✖ | ✖ Whoop |
| JHEF405 Pro | ✔ | ✖ | ✖ | ✔ | ✖ erst Update | ✖ | ⚠ prüfen |
| Mobula8 | ✔ | ✖ | ✖ | ⚠ andere Schalter | ✖ erst Update | ✖ | ✖ Whoop |

- **NeutronRC F435 Mini:** benutzt andere Mode-Plätze. Vor dem Baukasten "Alle Schalter vorher leeren" ankreuzen, sonst mischen sich alte und neue Belegung. AUX2 oben ist dort heute Position halten, das ändert sich dann.
- **Mini, wichtig:** Im Backup fliegt sie bei Funkverlust automatisch zurück, schon ab 5 Satelliten und ohne Kompass. Bitte vor dem nächsten Flug prüfen.
- **Mobula8:** hat eine eigene Schalterbelegung, siehe Baustein `modes_mobula8.txt`.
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

1. `chirp_autotune.txt` einspielen. In der CLI aus der Gruppe "PID-Loop" nur **eine** `blackbox_sample_rate`-Zeile übernehmen.
2. Blackbox-Speicher leeren.
3. In Acro fliegen, alles in einem Flug ohne Disarm: AUX4 oben, 20 Sekunden warten, AUX4 aus. Dreimal, für Roll, Pitch und Yaw.
4. Log im Tab **Autotune** laden und die Werte übernehmen.
5. `chirp_fertig.txt` einspielen und ein Backup in `drohnen/` ablegen.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `presets/standard_setup.txt` | Alles zusammen, zum Ankreuzen (nur als Preset-Quelle) |
| `presets/rates_auswahl.txt` | Drei Rate-Profile mit Auswahl |
| `presets/bausteine/` | Einzelne Presets: Basis, Modes, Rates, OSD, VTX, Motoren, GPS, Chirp |
| `drohnen/` | Vollständige Backups je Drohne, inklusive Tune |
| `index.json` | Liste für den Configurator, wird automatisch erzeugt |

## Etwas ändern

Datei in `presets/` bearbeiten und pushen, das geht auch direkt auf GitHub. Eine GitHub Action erneuert danach `index.json`.
Lokal: `node tools/index.mjs`

## Backups in `drohnen/`

- Nur für genau diese Drohne gedacht. Sie setzen zuerst alles auf Standard zurück.
- Endet die Datei nicht mit `save`, muss das nach dem Einfügen in die CLI noch eingegeben werden.
- Vor dem Hochladen `mcu_id`, `expresslrs_uid` und Koordinaten (`gps_lap_timer_gate_lat`, `gps_lap_timer_gate_lon`) entfernen. Die UID gehört zur Bindung zwischen Sender und Empfänger.
