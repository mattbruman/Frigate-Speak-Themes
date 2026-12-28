# Frigate Speak Themes

Home Assistant blueprint that speaks themed Frigate person detections on media
players using Nabu Cloud TTS.

## Files

- `blueprints/automation/frigate_speak_themes.yaml` — the blueprint (500 phrases).
- `helpers/frigate_speak_themes.yaml` — the two helpers the blueprint expects.

## Setup

1. Add the helpers from `helpers/frigate_speak_themes.yaml` to `configuration.yaml`
   and restart Home Assistant.
2. Copy the blueprint into `config/blueprints/automation/` (or use
   **Settings > Automations & Scenes > Blueprints > New Blueprint > Import Blueprint**).
3. Create an automation from the blueprint and pick:
   - your media players and Nabu Cloud TTS entity,
   - your Frigate person sensors,
   - the two helpers created above,
   - optionally a Nabu voice (for example `AriaNeural`), language, and pitch.
4. Father's Day and Mother's Day phrases use the `father_name` / `mother_name`
   blueprint inputs (defaults `Matt` and `Andie`).

## Theming

- Automatic USA holiday and season themes; each holiday season is at least one
  week. Christmas runs Dec 1–25, Thanksgiving runs the week before through
  Thanksgiving night, Halloween runs Oct 15–31, Pride runs all of June.
- The movie/TV `input_select` is a total replacement for holiday/season themes.
- Turning the bypass `input_boolean` on speaks only the five generic phrases.
