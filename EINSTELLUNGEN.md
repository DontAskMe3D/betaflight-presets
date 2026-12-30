# Einstellungen und Presets

Nachschlagewerk zu den Presets in diesem Repo. Geprüft am Quellcode von Betaflight 2025.12.1 und 2026.12.1.
Stand: 29.12.2026. Einrichtung und Testliste stehen im [README](README.md).

1. [Preset-Auswahl im Baukasten](#1-preset-auswahl-im-baukasten)
2. [Weitere Presets](#2-weitere-presets)
3. [Schalter](#3-schalter)
4. [Einstellungen und ihr Zweck](#4-einstellungen-und-ihr-zweck)
5. [Für Lua-Skripte auf dem Sender](#5-für-lua-skripte-auf-dem-sender)

## 1. Preset-Auswahl im Baukasten

Im Configurator unter **Presets** nach **Grins - Baukasten 2026.12 (auch 2025.12)** suchen.

| Gruppe | Auswahl | Vorausgewählt |
| --- | --- | --- |
| Einzeln | Basis | ja |
| Einzeln | Alle Schalter vorher leeren (danach Schalter unten wählen) |  |
| Schalter (nur eine) | Standard (AUX1 Arm, AUX3 Flugmodus, AUX4 Beeper) | ja |
| Schalter (nur eine) | Mobula8 |  |
| Rates (nur eine) | Alle drei Profile: RACING (MCK), FREESTYL, CINEMA | ja |
| Rates (nur eine) | Betaflight (nur das aktive Profil) |  |
| Rates (nur eine) | Mobula8 (Actual) |  |
| Rates-Extras | Gaskurve für Race-Drohnen (6S, stark), in Profil 1 bis 3 |  |
| Rates-Extras | Cinema-Rates (Vanover) in Rate-Profil 3 |  |
| Motoren (vorher prüfen) (nur eine) | DShot300 mit RPM-Filter, 12 Magnete |  |
| Motoren (vorher prüfen) (nur eine) | DShot600 mit RPM-Filter, 14 Magnete |  |
| Einzeln | Props out (Drehrichtung vorher prüfen) |  |
| HDZero | OSD auf HDZero | ja |
| HDZero | VTX-Tabelle | ja |
| Einzeln | OSD vorher leeren (kein Durcheinander) | ja |
| OSD-Layout (nur eine) | Stick-Anzeige (Crazybee, Flywoo) | ja |
| OSD-Layout (nur eine) | Racing (NeutronRC) |  |
| OSD-Layout (nur eine) | DJI O4 (NeutronRC Mini) |  |
| OSD-Layout (nur eine) | Mobula8 |  |
| Einzeln | OSD-Warnungen | ja |
| GPS | GPS einschalten |  |
| GPS | Rückkehr auf AUX2 unten, Pit Mode Mitte. Armen geht auch ohne 8 Satelliten, dann AUX2 **nicht** nach unten |  |
| GPS | Kompass nicht benutzen |  |
| GPS | Bei Funkverlust automatisch zurück (erst nach Test) |  |
| AUX2 Mitte (nicht geflogen) (nur eine) | Mit GPS: nur Höhe halten, erster Test |  |
| AUX2 Mitte (nicht geflogen) (nur eine) | Mit GPS: Position und Höhe halten, erst nach Prüfung |  |
| AUX2 Mitte (nicht geflogen) (nur eine) | Ohne GPS: Launch Control, Pit Mode bleibt unten |  |
| Turtle (nicht geflogen) (nur eine) | Autostopp, danach neu armen |  |
| Turtle (nicht geflogen) (nur eine) | Autostopp und direkt weiterfliegen, Motoren bleiben scharf |  |
| Extras | Dynamic Idle 3500 (5 Zoll, braucht bidirektionales DShot) |  |
| Extras | Akku-Ausgleich |  |
| Extras | OSD: Name des Rate-Profils |  |
| Extras | GPS Lap Timer (Firmware mit GPS_LAP_TIMER) |  |
| OSD für GPS | Rückkehr: Satelliten, Entfernung, Höhe, Pfeil zum Start |  |
| OSD für GPS | Tempo |  |
| OSD für GPS | Flugmodus (zeigt RESC bei der Rückkehr) |  |
| OSD für GPS | Koordinaten (zum Wiederfinden) |  |
| Chirp für Autotune, AUX4 oben (Firmware mit Option Chirp) (nur eine) | PID-Loop 3,2 kHz (BMI270) |  |
| Chirp für Autotune, AUX4 oben (Firmware mit Option Chirp) (nur eine) | PID-Loop 4 kHz |  |
| Chirp für Autotune, AUX4 oben (Firmware mit Option Chirp) (nur eine) | PID-Loop 8 kHz |  |

## 2. Weitere Presets

| Preset | Für | Zweck |
| --- | --- | --- |
| Grins - Rates-Auswahl | ab 4.4 | Drei Rate-Profile, mit anderen Freestyle- und Cinematic-Rates zur Wahl |
| Grins - Race 5 Zoll | getrennt bis 4.5 und ab 2025.12 | Alles für 5-Zoll-Racer mit HDZero auf einmal, mit Race-Gaskurve |
| Grins - Standard-Setup | ab 4.4 | Einfaches Grundsetup, vor allem für 4.4 und 4.5 |
| Grins - Gaskurve | getrennt bis 4.5 und ab 2025.12 | Schwebepunkt bei etwa 25 % Gas, in Profil 1 bis 3 |
| Grins - Chirp und Autotune | 2026.12 | Messflug zum Tunen vorbereiten und danach zurückstellen |

Jeder Baustein aus dem Baukasten lässt sich auch einzeln laden.

## 3. Schalter

| Schalter | Oben | Mitte | Unten |
| --- | --- | --- | --- |
| AUX1 | Arm | | Aus |
| AUX2 mit GPS | Normal | Pit Mode (unscharf), Höhe oder Position halten (im Flug) | Rückkehr |
| AUX2 ohne GPS | Normal | Launch Control | Pit Mode |
| AUX3 | Acro | Angle | Turtle |
| AUX4 | Beeper, beim Tunen auch Chirp | | Aus |

Das ist die Belegung aus dem Baukasten mit allen passenden Optionen. Die Mobula8 und ältere Backups weichen ab.
Die Rate-Profile haben absichtlich keinen Schalter.

## 4. Einstellungen und ihr Zweck

**Gilt für:** *alles* = einmal pro Drohne, *Rate* = je Rate-Profil, *PID* = je PID-Profil. "–" bei "Unser Wert" heißt: Das Preset ändert nichts.

### Rates und Gas

| Einstellung | Bereich | Gilt für | Unser Wert | Zweck |
| --- | --- | --- | --- | --- |
| `rateprofile_name` | 8 Zeichen | Rate | RACING, FREESTYL, CINEMA | Name im OSD |
| `rates_type` | BETAFLIGHT, ACTUAL und weitere | Rate | je Profil | Legt fest, wie die Zahlen darunter gelesen werden |
| `roll_rc_rate`, `pitch_`, `yaw_` | 1 bis 255 | Rate | je Profil | ACTUAL: Empfindlichkeit in der Mitte, mal 10 Grad/s |
| `roll_srate`, `pitch_`, `yaw_` | Betaflight bis 100, Actual bis 200 | Rate | je Profil | ACTUAL: höchste Drehrate, mal 10 Grad/s |
| `roll_expo`, `pitch_`, `yaw_` | 0 bis 100 | Rate | 0 oder 70 | Höher = weicher um die Mitte |
| `thr_mid` | 0 bis 100 | Rate | 25 als Extra | Knüppelstellung des Schwebepunkts in % |
| `thr_hover` | 0 bis 100 | Rate | 25 als Extra | Motorgas an dieser Stelle in %. Ab 2025.12 |
| `thr_expo` | 0 bis 100 | Rate | 65 als Extra | Höher = feiner rund um den Schwebepunkt |
| `throttle_limit_type`, `throttle_limit_percent` | OFF, SCALE, CLIP und 25 bis 100 | Rate | – | Begrenzt das Gas, z. B. für Anfänger oder kleine Hallen |

**Wichtig:** `thr_mid` und `thr_hover` immer zusammen ändern. `thr_mid = 25` mit `thr_hover = 50` gibt bei 25 % Knüppel schon 50 % Gas.

Die drei Profile:

| Profil | Typ | RC Rate (Roll/Nick/Gier) | Rate | Expo | Max. Grad/s |
| --- | --- | --- | --- | --- | --- |
| 1 RACING | BETAFLIGHT | 112 / 90 / 80 | 70 | 0 | 747 / 600 / 533 |
| 2 FREESTYL | ACTUAL | 18 / 18 / 18 | 100 | 70 | 1000 |
| 3 CINEMA | BETAFLIGHT | 100 / 100 / 100 | 59 | 1 | 488 |

### Höhe und Position halten

| Einstellung | Bereich | Gilt für | Unser Wert | Zweck |
| --- | --- | --- | --- | --- |
| `ap_hover_throttle` | 2025.12: 1100 bis 1700, 2026.12: bis 1700 | alles | je Drohne (Flywoo 1225) | Gas zum Schweben. Falsch = Springen oder Sinken beim Einschalten |
| `alt_hold_climb_rate` | 0 bis 200 | alles | – (50) | Steigen und Sinken, 50 = 5 m/s |
| `alt_hold_deadband` | 0 bis 70 | alles | – (20) | Totbereich am Gasknüppel in % |
| `pos_hold_deadband` | 0 bis 50 | alles | – (5) | Totbereich an Roll und Nick in % |
| `pos_hold_without_mag` | OFF, ON | alles | – (OFF) | Position halten ohne Kompass erlauben. **Nur 2025.12** |
| `mag_hardware` | AUTO, NONE und weitere | alles | NONE als Extra | Kompass an oder aus. Nie blind einschalten |

### Rückkehr und Failsafe

| Einstellung | Bereich | Gilt für | Unser Wert | Zweck |
| --- | --- | --- | --- | --- |
| `gps_rescue_min_sats` | 5 bis 50 | alles | 8 | Mindestzahl Satelliten |
| `gps_rescue_return_alt` | 5 bis 1000 | alles | 30 | Höhe beim Rückflug in Metern |
| `gps_rescue_initial_climb` | 0 bis 100 | alles | 10 | Erst so viele Meter steigen |
| `gps_rescue_ground_speed` | bis 3000 | alles | – | Tempo beim Rückflug in cm/s |
| `gps_rescue_allow_arming_without_fix` | OFF, ON | alles | ON | Armen ohne 8 Satelliten erlauben. In diesem Flug gibt es dann keine Rückkehr, siehe README |
| `failsafe_procedure` | DROP, AUTO-LAND, GPS-RESCUE | alles | nur nach Auswahl | Was bei Funkverlust passiert |

### Racing, Turtle und Runden

| Einstellung | Bereich | Gilt für | Unser Wert | Zweck |
| --- | --- | --- | --- | --- |
| `launch_angle_limit` | 0 bis 80 | PID | 30 | Größter Startwinkel in Grad, 0 = keine Grenze |
| `launch_trigger_throttle_percent` | 0 bis 90 | PID | 20 | Ab diesem Gas geht es los |
| `launch_trigger_allow_reset` | OFF, ON | PID | ON | Launch Control nach dem Start erneut erlauben |
| `launch_control_mode` | NORMAL, PITCHONLY, FULL | PID | – | Welche Achsen am Start gehalten werden |
| `crashflip_rate` | 0 bis 250 | alles | 30 | Turtle: Tempo begrenzen und Motoren stoppen, wenn sie richtig liegt. 0 = aus |
| `crashflip_auto_rearm` | OFF, ON | alles | OFF oder ON | ON = nach Turtle ohne neues Armen weiterfliegen |
| `gps_lap_timer_gate_tolerance_m` | 1 bis 100 | alles | 9 | Radius um das Tor in Metern |
| `gps_lap_timer_min_lap_time_s` | 0 bis 3000 | alles | 10 | Kürzere Runden zählen nicht, in Sekunden |

### Motoren, Akku und Extras

| Einstellung | Bereich | Gilt für | Unser Wert | Zweck |
| --- | --- | --- | --- | --- |
| `dyn_idle_min_rpm` | 0 bis 200 | PID | 35 als Extra | Mindestdrehzahl mal 100 U/min, 0 = aus. Braucht `dshot_bidir = ON` |
| `vbat_sag_compensation` | 0 bis 150 | PID | 100 als Extra | Gleicht sinkende Akkuspannung aus |
| `motor_output_limit` | 1 bis 100 | PID | – | Begrenzt die Motorleistung in % |
| `angle_limit` | 10 bis 80 | PID | – | Größte Neigung in Angle |
| `tpa_rate` | 0 bis 100 | PID | – | Dämpft die Regelung bei viel Gas |
| `motor_pwm_protocol` | DSHOT300, DSHOT600 und weitere | alles | je Drohne | Sprache zwischen FC und Regler |
| `motor_poles` | ab 4 | alles | 12 klein, 14 bei 5 Zoll | Magnete im Motor, nötig für richtige Drehzahlen |
| `yaw_motors_reversed` | OFF, ON | alles | ON bei Props out | Drehrichtung. Falsch = Drohne kreiselt beim Start |
| `small_angle` | 0 bis 180 | alles | 180 | Armen in jeder Lage erlauben |
| `report_cell_voltage` | OFF, ON | alles | ON | Zellspannung statt Gesamtspannung an den Sender |
| `rc_smoothing_auto_factor` | – | alles | 25 | Glättet die Knüppelsignale |

### Video und OSD

| Einstellung | Gilt für | Unser Wert | Zweck |
| --- | --- | --- | --- |
| `vtx_band`, `vtx_channel`, `vtx_power` | alles | 5, 3, 1 | Funkkanal und Sendeleistung, Leistung ist die Stufe in der VTX-Tabelle |
| `osd_displayport_device`, `vcd_video_system` | alles | MSP, HD | OSD über das digitale Videosystem |
| `osd_warn_bitmask` | alles | 20479 (ab 2025.12) | Welche Warnungen erscheinen. Bis 4.5 anders nummeriert |
| `osd_rssi_dbm_alarm` | alles | -95 | Warnung bei schwachem Signal |
| `osd_..._pos` | alles | je Layout | Position der Anzeigen |

### Nie von einer Drohne auf die andere übertragen

`align_board_*`, `align_mag`, `acc_calibration`, `mag_calibration`, Ports, Motor-Reihenfolge, `expresslrs_uid`, `gps_lap_timer_gate_lat`, `gps_lap_timer_gate_lon`.

## 5. Für Lua-Skripte auf dem Sender

Aus dem Firmware-Quellcode gelesen, **nicht an einer Drohne getestet**.

### Welche Einstellung ist erreichbar?

| Ziel | 2025.12 (API 1.47) | 2026.12 (API 1.49) |
| --- | --- | --- |
| Rate-Profil wechseln | `MSP_SELECT_SETTING` (210) | ebenso |
| Rates, `thr_mid`, `thr_hover`, `thr_expo`, Gaslimit | lesen 111, schreiben 204 | ebenso |
| `dyn_idle_min_rpm`, `vbat_sag_compensation` | lesen 94, schreiben 95 | ebenso |
| GPS Rescue und `ap_hover_throttle` | lesen 135, schreiben 225 | ebenso |
| Failsafe | lesen 75, schreiben 76 | ebenso |
| VTX-Kanal, Leistung, Pit Mode | lesen 88, schreiben 89 | ebenso |
| Name des Rate-Profils | `MSP2_GET_TEXT` (0x3006), Typ 4 | ebenso |
| Launch Control, Turtle, Höhe/Position halten, Lap Timer | **kein eigener MSP-Befehl**, nur CLI oder teils OSD-Menü | `MSP2_CLI_SETTING` (0x3010) |
| Speichern | `MSP_EEPROM_WRITE` (250), nur unscharf | ebenso |

### Rate-Profil wechseln

- Befehl 210 mit einem Byte: `0x80 + Profil`, also 128 = RACING, 129 = FREESTYL, 130 = CINEMA.
- Ohne die 0x80 wird stattdessen das **PID-Profil** gewechselt.
- Nummern über 3 schalten auf Profil 1.
- Die Firmware erlaubt den Wechsel auch gearmt. Am Boden wechseln ist sicherer.
- Auf allen Drohnen gilt dieselbe Reihenfolge, sobald das Rates-Preset geladen ist. Das Skript sollte trotzdem den Namen auslesen und anzeigen.

### `MSP2_CLI_SETTING` in 2026.12

- **Lesen:** Text `crashflip_rate` senden, Antwort ist `crashflip_rate = 30`.
- **Schreiben:** Text `crashflip_rate = 30` senden. Die Antwort zeigt den neuen Wert.
- `MSP2_CLI_SETTING_INFO` (0x3011) liefert Angaben zu einer Einstellung, etwa zum Typ.
- Die Firmware nimmt MSPv2 auch über Telemetrie an. Das offizielle Betaflight-Lua-Skript nutzt aber das ältere Format. Ein eigenes Skript muss MSPv2 selbst bauen.
- Die Befehle brauchen eine Firmware mit CLI.

### Regeln für ein sicheres Skript

1. **Version zuerst abfragen** (`MSP_API_VERSION`) und Unbekanntes ausblenden.
2. **Nur unscharf schreiben.** Im Handler von `MSP2_CLI_SETTING` habe ich keine Sperre für den gearmten Zustand gefunden. Das Skript muss selbst sperren.
3. **Lesen, ändern, zurückschreiben, erneut lesen.** Befehle wie 204 oder 95 überschreiben immer den ganzen Block. Nie nur einzelne Werte senden.
4. **Aktives Profil beachten.** Rate- und PID-Werte landen im gerade aktiven Profil.
5. **`thr_mid` und `thr_hover` nur gemeinsam ändern.**
6. **Speichern nicht vergessen** (250). Manche Werte wirken evtl. erst nach einem Neustart, also ohne Propeller testen.
7. **Nicht ins Schnellmenü:** Ausrichtung, Motor-Einstellungen, `mag_hardware`, `failsafe_procedure` und Mode-Zuordnungen.

### Vorschlag fürs Schnellmenü

| Seite | Inhalt | Firmware |
| --- | --- | --- |
| Rates | RACING, FREESTYL, CINEMA, aktives Profil anzeigen | alle |
| Video | Kanal, Leistung, Pit Mode | alle |
| Rückkehr | Höhe, Mindest-Satelliten, Schwebegas anzeigen | mit GPS |
| Racing | Startwinkel, Gas-Auslöser, Turtle-Verhalten | 2026.12 |
| Gas | Gaslimit | alle |
