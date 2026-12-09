# Atlasly handoff (Dec 8, 2026)

Repo: soneyefaruqolajuwon-bot/Path-of-Immortal, branch `claude/blender-editing-connection-5ixl6x`. House rules live in `CLAUDE.md` (read first).

## Done
- **Svalbard re-cut** (`videos/svalbard-v2/out/svalbard_v2.mp4`, 4:53, -14 LUFS, same thumbnail). Title chosen by user: "The Arctic Island Where Anyone Can Live Without a Visa". Description + chapters + pinned comment given. Old Svalbard long-form to be made private.
- **Rich vs Poor** (`videos/rich-long/out/rich_long.mp4`, 4:50, -14.1 LUFS): FIXED Dec 9 and approved by the user as this week's long-form (the wheat-seed journey is a real through-line). Both errors removed without re-recording via `tools/recut.py` (cut "Bolivia's only door to the ocean"; "Mississippi, St. Lawrence and Columbia" -> "Mississippi and the St. Lawrence COMBINED", Columbia bar dropped). Rebuild = `render.py` then `recut.py`. Quinoa race v2 is on hold (same Bolivia story).
- **Congo Short** (`videos/congo-short/out/congo_short.mp4` + `_tiktok.mp4`, 1:04): same Columbia fix applied via its `tools/recut.py` (no re-record needed). Title pick "Why Can't Ships Sail Into Africa?"; Related video = Rich vs Poor long-form.
- CLAUDE.md updated: pick the best format per topic (race, investigation, before/after, myth-buster, journey, what-if); learn from each video's data; let the full answer build to the end; 4+ min AVD target for long-forms.

## Waiting on the user (recordings)
1. **Short: "Bolivia Has a Beach… in Peru"** (script in chat; Bolivia Mar, 1992 Fujimori/Paz Zamora, ~3 mi near Ilo, 99 yrs to 2091, never built; 2010 Acta de Ilo let Bolivian navy ships into Ilo). End card: "WOULD YOU VACATION ON BOLIVIA'S BEACH? 👇". Build 9:16 YouTube + TikTok.
2. **ON HOLD: Rich vs Poor long-form v2: "the quinoa race"** (script in chat, ~5.5 min). Two sacks of quinoa from Lake Titicaca (Peru vs Bolivia) race to Los Angeles; Tambo Quemado border, 1879 war, 1904 treaty/Arica, ICJ 2018 (12-3), UN landlocked costs 27-60%, Congo rapids, Peru's coastal quinoa overtaking Bolivia (2014), smuggling claim, Boliviamar beach, navy on a lake. Recommended title: "Why Is Peru Twice as Rich as Bolivia?". Rebuild in `videos/rich-long` reusing scenes + add race scoreboard.

## Older pending
- Haskell Short awaiting recording; Greenland and Haiti Short endings need rewrites.
- Ask the user which posted long-form held ~2 min and get its retention graph.

## Workflow reminders
Voice: ElevenLabs Jon, 1.2x via `tools/align_vo.py`. Build: `tools/build_html.py`, stills `tools/render.cjs stills`, render `tools/render.py` (~10 min), SFX `tools/make_sfx.py`, captions `tools/make_captions.py`. QA 3 passes (stills, timing, final mp4 frames + -14 LUFS). Commit + push, then send files with titles (5-8 + pick), description, pinned comment, Related video.
