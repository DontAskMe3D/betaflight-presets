# Meine Betaflight-Presets

Standardeinstellungen für neue Drohnen, direkt ladbar im Betaflight Configurator.
Erstellt aus Backups mit Betaflight 4.4 und 4.5.

## Im Configurator einrichten (einmalig)

Dafür muss das Repo öffentlich sein, weil der Configurator ohne Login lädt.

1. **Presets → Preset Sources** öffnen und eine neue Quelle anlegen.
2. URL: `https://github.com/DEIN-NAME/betaflight-presets`
3. GitHub Branch: `main`
4. Speichern und die Quelle aktivieren.

## Neue Drohne einrichten

1. Backup machen (im Presets-Tab oder mit `diff all` in der CLI) und in `drohnen/` ablegen.
2. Im Presets-Tab nach **Grins** suchen und **Standard-Setup** öffnen.
3. Auswählen, was übernommen werden soll, dann anwenden und speichern.
4. Von Hand einstellen: Ports, Empfänger, Board-Ausrichtung, Akkuwerte, Motoren, Tune.
5. **Ohne Propeller** Schalter, Failsafe, Motorreihenfolge und Drehrichtung prüfen.

Ohne Configurator-Quelle geht es auch: den Inhalt einer Datei aus `presets/bausteine/` in die CLI kopieren und `save` eingeben.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `presets/standard_setup.txt` | Alles zusammen, zum Ankreuzen |
| `presets/bausteine/` | Einzelne Presets: Basis, Modes, Rates, OSD, VTX, Motoren |
| `drohnen/` | Vollständige Backups je Drohne, inklusive Tune |
| `index.json` | Liste für den Configurator, wird automatisch erzeugt |

## Etwas ändern

Datei in `presets/` bearbeiten und pushen, das geht auch direkt auf GitHub. Eine GitHub Action erneuert danach `index.json`.
Lokal: `node tools/index.mjs`

## Backups in `drohnen/`

- Nur für genau diese Drohne gedacht. Sie setzen zuerst alles auf Standard zurück.
- Endet die Datei nicht mit `save`, muss das nach dem Einfügen in die CLI noch eingegeben werden.
- Vor dem Hochladen `mcu_id` und `expresslrs_uid` entfernen. Die UID gehört zur Bindung zwischen Sender und Empfänger.
