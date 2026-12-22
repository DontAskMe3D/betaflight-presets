# Meine Betaflight-Presets

Standardeinstellungen für neue Drohnen.
Erstellt aus Backups mit Betaflight 4.4 und 4.5.

## Neue Drohne einrichten

Das Repo ist privat, deshalb werden die Presets über die CLI eingespielt.

1. Backup machen (`diff all` in der CLI) und in `drohnen/` ablegen.
2. Gewünschte Dateien aus `presets/bausteine/` öffnen und den Inhalt nacheinander in die CLI kopieren.
   Bei Modes, Rates und OSD-Layout jeweils nur eine Variante nehmen.
3. `save` eingeben.
4. Von Hand einstellen: Ports, Empfänger, Board-Ausrichtung, Akkuwerte, Motoren, Tune.
5. **Ohne Propeller** Schalter, Failsafe, Motorreihenfolge und Drehrichtung prüfen.

`presets/standard_setup.txt` nicht in die CLI kopieren. Die Datei verweist nur auf die Bausteine und funktioniert nur als Preset-Quelle.

## Optional: direkt im Configurator laden

Geht nur, wenn das Repo öffentlich ist, weil der Configurator ohne Login lädt.
Dann unter **Presets → Preset Sources** die Repo-URL und den Branch `main` eintragen, die Quelle aktivieren und nach **Grins** suchen.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `presets/standard_setup.txt` | Alles zusammen, zum Ankreuzen (nur als Preset-Quelle) |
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
