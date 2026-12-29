# Archiv: alte Configs

**Alt, nicht ungeprüft einspielen.** Nur zum Nachschlagen. Viele Drohnen wurden damals nur schnell eingerichtet, und die Hardware kann sich seitdem geändert haben.

- Entfernt: Chip-Kennung, Bind-Daten, Namen, Kalibrierwerte, Statistik und Kommentare. `defaults` ist auskommentiert, `save` fehlt absichtlich.
- Nicht übernommen: doppelte Dateien, Werksabzüge der Hersteller, ein fremder Tune und alle Blackbox-Logs (können GPS-Positionen enthalten).
- Dateiname: `Datum_Firmware_Board`. Die Ordner heißen wie die alten Modellordner.
- Die Spalte "Brauchbar?" bewertet nur die **alte Config**, nicht die Drohne. Bis auf den Ordner `lost` kann es jedes Modell noch geben.

## Was man noch gebrauchen kann

- **Zum Nachschlagen:** Ports, Ausrichtung und Drehrichtung, aber nur wenn Board und Einbau noch gleich sind. OSD-Positionen als Vorlage.
- **Rates:** Fast überall dieselben Betaflight-Rates (112/70 oder 110/75). Sie stecken schon im Baustein `rates_betaflight.txt`.
- **Schalter:** Fast überall Arm auf AUX1, Angle auf AUX3 Mitte, Turtle auf AUX3 unten, Beeper auf AUX4.
- **Nicht übernehmen:** PID- und Filterwerte aus 4.0 bis 4.5. Die D-Werte bedeuten ab 2025.12 etwas anderes (früher war `d_roll` das Maximum, jetzt ist es der Grundwert). Auch OSD-Warnungen und Mode-Plätze passen nicht 1:1.

## Übersicht

| Modell | Neuester Stand | Board | Firmware | Video | Auffällig | Brauchbar? |
| --- | --- | --- | --- | --- | --- | --- |
| 25_cineape_analog | 05/2023 | DarwinF411 | 4.3.2 | Analog | Master 160 im ersten Backup | Nein, zu alt |
| 36zoll_jmtrazer_avatar | 01/2024 | NeutronRC F435 SE | 4.5.0 | HD (MSP) | PIDs Standard, DShot300, 12 Magnete | Ports und Drehrichtung |
| 3zoll_aost3_analog | 05/2023 | JHEF411 | 4.4.1 | Analog | Ausrichtung Yaw 270 | Nein, zu alt |
| 3zoll_aost3_hdzero | 03/2024 | JHEF411 | 4.5.0 | HD (MSP) | Master 155, Yaw 270 | Nur zum Nachschlagen |
| 3zoll_aost3_dji | 04/2025 | JHEF411 | 4.5.0 | DJI | Master 150, Yaw 90 | Ports und Ausrichtung |
| 3zoll_tank_analog | 03/2024 | zuletzt NeutronRC F435 SE | 4.2 bis 4.5.0 | Analog, zuletzt HD | Vier verschiedene Boards im selben Ordner | Nur der letzte Stand |
| 4zoll_reconlr_avatar | 07/2023 | JHEF7DUAL | 4.4.0 | HD (MSP) | GPS, Rescue auf AUX2 unten, Yaw 225 | GPS-Port und Ausrichtung |
| 5zoll_apex_analog | 08/2024 | Matek F722SE | 4.5.0 | Analog | PIDs Standard, Yaw 180 | Ports und Ausrichtung |
| 5zoll_foxeercaesar_hdzero | 01/2024 | SpeedyBee F7 Mini | 4.5.0 | HD (MSP) | PIDs Standard | Ports |
| 5zoll_foxeercaesarv2_hdzero | 12/2025 | Foxeer F722 V4 | 2025.12.1 | HDZero | PIDs Standard | Ja, fast aktuell |
| 5zoll_openracer_analog4k | 02/2023 | zuletzt SpeedyBee F405 V3 | 4.4.0 | Analog | Kein bidirektionales DShot | Nein, Board gewechselt |
| 5zoll_openracer_avatar | 03/2023 | SpeedyBee F405 V3 | 4.4.0 | HD (MSP) | DShot600, eigene PIDs | Nur zum Nachschlagen |
| 5zoll_switchbackpro_hdzero | 04/2023 | T-Motor F7 | 4.4.1 | HDZero | Weiche eigene PIDs, DShot600 | Nur zum Nachschlagen |
| 5zoll_ultralight_o4 | 12/2025 | NeutronRC F435 Mini | 2025.12.1 | DJI O4 | GPS, Altitude/Position Hold auf AUX2 | Neuer Stand: `drohnen/neutronrc_f435mini_alt.txt` |
| 65mmhdzero | 11/2024 | Crazybee F4 SX1280 | 4.5.1 | HDZero | Eigene PIDs, Yaw 45 | Nur für diesen Whoop |
| 75mm_tinyhawks1_analog | 01/2023 | Matek F411RX | 4.0 bis 4.4 | Analog | Master 160, andere Schalter | Nein, zu alt |
| 75mm_whoop_avatar | 04/2023 | Crazybee F4 SX1280 | 4.4.0 | HD (MSP) | Master 160, Yaw 270 | Nein, zu alt |
| 85mm_mobula8_analog | 02/2024 | Crazybee F4 SX1280 | 4.3.1 | Analog | Eigene PIDs | Nein, zu alt |
| 85mm_mobula8_hdzero | 09/2024 | zuletzt BetaflightF4 | 4.4.3 | HDZero/Walksnail | Letzter Stand war als "bester Tune" benannt | Neuer Stand: `drohnen/mobula8_walksnail.txt` |
| mobula8_analog | 06/2023 | Crazybee F4 SX1280 | 4.4.2 | Analog | Master 120, Yaw 90 | Nein, zu alt |
| ultralighttp_analog | 05/2024 | NeutronRC F435 Mini | 4.5.0 | Analog | Yaw 45, Master 150 | Ausrichtung |
| skythe/35zoll_skythe_am32_hdzero | 06/2024 | NeutronRC F435 Mini | 4.5.0 | HDZero | GPS-Funktion an, Master 110 | Nur zum Nachschlagen |
| skythe/35zoll_skythe_hdzero | 12/2023 | JHEF405PRO | 4.4.1 | HDZero | Yaw 270 | Siehe `drohnen/jhef405pro.txt` |
| skythe/35zoll_skythe_hdzero_mpu6000 | 09/2024 | Flywoo F745 AIO | 4.4.3 | HDZero | Kaum eingerichtet | Nein |
| lost, fcs, allgemein | 2022 bis 2023 | verschieden | 4.3 bis 4.4 | verschieden | Verlorene Drohnen, lose Boards, alte Vorlagen | Nein |
