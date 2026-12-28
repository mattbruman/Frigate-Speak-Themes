# Frigate Speak Themes

Home Assistant blueprint and dashboard card that speak themed Frigate person
detections on media players using Nabu Cloud TTS.

## Files

- `blueprints/automation/frigate_speak_themes.yaml` — blueprint (500 phrases).
- `helpers/frigate_speak_themes.yaml` — bypass boolean, voice select (47 English
  Azure voices), and theme select helpers.
- `sensors/frigate_speak_themes.yaml` — `sensor.frigate_speak_theme`, the theme
  picking sensor other cards can read.
- `www/frigate-speak-themes-card.js` — custom card for voice, sample phrase,
  random phrase, and global theme switching.
- `AGENT_PROMPT.md` — shareable prompt for other agents adding theme-aware cards.

## Setup

1. Add `helpers/frigate_speak_themes.yaml` and `sensors/frigate_speak_themes.yaml`
   to `configuration.yaml` and restart Home Assistant.
2. Copy the blueprint into `config/blueprints/automation/` and create an automation
   from it. Pick your media players, Nabu TTS entity, Frigate person sensors, and
   the three helpers.
3. Copy `www/frigate-speak-themes-card.js` into your HA `www/` folder and add a
   Lovelace resource:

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

The card can speak a typed sample phrase or a random phrase from the current
theme's phrase database. Changing its theme or voice dropdown updates the
helpers, so the blueprint and `sensor.frigate_speak_theme` follow along.
