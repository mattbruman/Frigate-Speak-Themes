# Agent prompt: Frigate Speak Themes theme picking sensors

You are adding theme-aware cards to a Home Assistant dashboard that uses the
Frigate Speak Themes blueprint. Work in the `mattbruman/Frigate-Speak-Themes`
repository and update the open pull request.

## 1. Theme picking sensors

Ensure `sensors/frigate_speak_themes.yaml` is included in `configuration.yaml`
and restart HA. It provides:

- `sensor.frigate_speak_theme` — machine-friendly theme id, one of:
  `generic`, `back_to_the_future`, `star_wars`, `star_trek`, `ghostbusters`,
  `die_hard`, `grinch`, `the_office`, `harry_potter`, `new_year`, `christmas`,
  `thanksgiving`, `halloween`, `labor_day`, `independence_day`, `juneteenth`,
  `fathers_day`, `pride`, `memorial_day`, `mothers_day`, `st_patricks`,
  `easter`, `valentines`, `spring`, `summer`, `autumn`, `winter`, `cyberpunk`,
  `lcars`, `pipboy_green`, `pipboy_amber`, `matrix`, `tron`, `nostromo`,
  `synthwave`, `hal_9000`, `bttf_time_circuits`.
- `sensor.frigate_speak_theme_text` — the same current theme as display text,
  for example `Christmas` or `HAL 9000 (calm and red)`.
- `input_boolean.frigate_speak_bypass = on` forces `generic`.
- `input_select.frigate_speak_theme` overrides the automatic calendar unless its
  value is `Automatic`.

## 2. New image themes

- Cyberpunk (`cyberpunk`)
- LCARS (starship console) (`lcars`)
- Pip-Boy (green) (`pipboy_green`)
- Pip-Boy (amber) (`pipboy_amber`)
- Matrix (digital rain) (`matrix`)
- Tron (the grid) (`tron`)
- Nostromo (MU/TH/UR terminal) (`nostromo`)
- Synthwave (neon sunset) (`synthwave`)
- HAL 9000 (calm and red) (`hal_9000`)
- Back to the Future (Time Circuits) (`bttf_time_circuits`)

`nostromo` and `synthwave` are sound-only themes: play their effect and skip TTS.
Every theme has a sound file at `/local/sounds/<theme_id>.wav`.

## 3. Theme-aware cards you build

- Read `hass.states['sensor.frigate_speak_theme'].state` for logic and
  `hass.states['sensor.frigate_speak_theme_text'].state` for labels.
- Re-render your card colors, icons, and phrases whenever the sensor changes.
- Do not duplicate the phrase database; the blueprint and card own it.
- Change the global theme with `input_select.select_option` on
  `input_select.frigate_speak_theme` using one of the labels in
  `helpers/frigate_speak_themes.yaml`.

## 4. Verification

- Change `input_select.frigate_speak_theme` and confirm both sensors update.
- Turn the bypass boolean on and confirm both sensors become `generic` / `Generic`.
- Set the theme select to `Automatic` and confirm the calendar drives the sensors.
