# Frigate Speak Themes

Home Assistant blueprint and dashboard card that speak themed Frigate person
detections on media players using Nabu Cloud TTS, with a sound effect before
each alert.

## Files

- `blueprints/automation/frigate_speak_themes.yaml` — blueprint (540 phrases).
- `helpers/frigate_speak_themes.yaml` — bypass boolean, voice select (47 English
  Azure voices), and theme select helpers.
- `sensors/frigate_speak_themes.yaml` — `sensor.frigate_speak_theme` (theme id)
  and `sensor.frigate_speak_theme_text` (display text).
- `www/frigate-speak-themes-card.js` — custom card for voice, sample phrase,
  random phrase, and global theme switching.
- `www/sounds/<theme_id>.wav` — one sound effect per theme.
- `AGENT_PROMPT.md` — shareable prompt for other agents adding theme-aware cards.

## New image themes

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

`nostromo` and `synthwave` are sound-only: they play their effect without TTS.

## Setup

1. Add `helpers/frigate_speak_themes.yaml` and `sensors/frigate_speak_themes.yaml`
   to `configuration.yaml` and restart Home Assistant.
2. Copy the blueprint into `config/blueprints/automation/` and create an automation
   from it. Pick your media players, Nabu TTS entity, Frigate person sensors, and
   the three helpers.
3. Copy `www/` into your HA `www/` folder and add a Lovelace resource:

   ```yaml
   lovelace:
     resources:
       - url: /local/frigate-speak-themes-card.js
         type: module
   ```

4. Add the card to a dashboard:

   ```yaml
   type: custom:frigate-speak-themes-card
   tts_entity: tts.nabu_casa_cloud
   media_players:
     - media_player.living_room
   camera_name: Front Door
   ```

The card setup editor exposes media players, TTS entity, camera name, mother/
father names, and sound base URL. The card also has runtime dropdowns populated
from your HA entities. YAML `tts_entity` and `media_players` are optional
defaults; without a configured TTS entity it uses `tts.nabu_casa_cloud`.
Voice helpers store full Azure IDs; TTS calls use the short voice name.

The card can speak a typed sample phrase or a random phrase from the current
theme's phrase database. Changing its theme or voice dropdown updates the
helpers, so the blueprint and both theme sensors follow along.
