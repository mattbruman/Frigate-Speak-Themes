# Agent prompt: Frigate Speak Themes theme picking sensor

You are adding theme-aware cards to a Home Assistant dashboard that uses the
Frigate Speak Themes blueprint. Work in the `mattbruman/Frigate-Speak-Themes`
repository and update the existing pull request.

## 1. Theme picking sensor

Ensure this template sensor exists by adding `sensors/frigate_speak_themes.yaml`
to `configuration.yaml` (or an included template sensors file) and restarting HA:

- Entity: `sensor.frigate_speak_theme`
- State is one of these theme ids: `generic`, `back_to_the_future`, `star_wars`,
  `star_trek`, `ghostbusters`, `die_hard`, `grinch`, `the_office`, `harry_potter`,
  `new_year`, `christmas`, `thanksgiving`, `halloween`, `labor_day`,
  `independence_day`, `juneteenth`, `fathers_day`, `pride`, `memorial_day`,
  `mothers_day`, `st_patricks`, `easter`, `valentines`, `spring`, `summer`,
  `autumn`, `winter`.
- `input_boolean.frigate_speak_bypass = on` forces `generic`.
- `input_select.frigate_speak_theme` overrides the automatic calendar unless its
  value is `Automatic`.
- `Automatic` runs the USA holiday/season engine already in the sensor YAML.
- Attributes: `voice`, `theme_selection`, `bypass`.

## 2. Theme-aware cards you build

- Read `hass.states['sensor.frigate_speak_theme'].state` and re-render your card
  colors, icons, and phrases whenever that state changes.
- Do not duplicate the 500-phrase database in your cards; the blueprint and the
  Frigate Speak Themes card already own it.
- To change the theme globally, call `input_select.select_option` on
  `input_select.frigate_speak_theme` with one of these labels: Automatic, Generic,
  Back to the Future, Star Wars, Star Trek, Ghostbusters, Die Hard, Grinch,
  The Office, Harry Potter, New Year, Christmas, Thanksgiving, Halloween,
  Labor Day, Independence Day, Juneteenth, Father's Day, Pride, Memorial Day,
  Mother's Day, St. Patrick's Day, Easter, Valentine's Day, Spring, Summer,
  Autumn, Winter.

## 3. Verification

- Change `input_select.frigate_speak_theme` and confirm `sensor.frigate_speak_theme`
  changes to the matching theme id.
- Turn `input_boolean.frigate_speak_bypass` on and confirm the sensor becomes
  `generic`.
- Set the theme select back to `Automatic` and confirm the sensor follows the
  holiday/season calendar.
