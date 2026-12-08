# Atlasly handoff (Dec 8, 2026)

Repo: soneyefaruqolajuwon-bot/Path-of-Immortal, branch `claude/blender-editing-connection-5ixl6x`. House rules live in `CLAUDE.md` (read first).

## Done
- **Svalbard re-cut** (`videos/svalbard-v2/out/svalbard_v2.mp4`, 4:53, -14 LUFS, same thumbnail). Title chosen by user: "The Arctic Island Where Anyone Can Live Without a Visa". Description + chapters + pinned comment given. Old Svalbard long-form to be made private.
- **Rich vs Poor** (`videos/rich-long/out/rich_long.mp4`) rendered but NOT posted. Don't post this cut: it answers at 0:30 then lists proof (the pattern that held the last long-form to ~2 min), and has 2 errors (Columbia river comparison; Antofagasta was not Bolivia's "only" port).
- CLAUDE.md updated: pick the best format per topic (race, investigation, before/after, myth-buster, journey, what-if); learn from each video's data; let the full answer build to the end; 4+ min AVD target for long-forms.

## Waiting on the user (recordings)
1. **Short: "Bolivia Has a Beach… in Peru"** (script in chat; Bolivia Mar, 1992 Fujimori/Paz Zamora, ~3 mi near Ilo, 99 yrs to 2091, never built; 2010 Acta de Ilo let Bolivian navy ships into Ilo). End card: "WOULD YOU VACATION ON BOLIVIA'S BEACH? 👇". Build 9:16 YouTube + TikTok.
2. **Rich vs Poor long-form v2: "the quinoa race"** (script in chat, ~5.5 min). Two sacks of quinoa from Lake Titicaca (Peru vs Bolivia) race to Los Angeles; Tambo Quemado border, 1879 war, 1904 treaty/Arica, ICJ 2018 (12-3), UN landlocked costs 27-60%, Congo rapids, Peru's coastal quinoa overtaking Bolivia (2014), smuggling claim, Boliviamar beach, navy on a lake. Recommended title: "Why Is Peru Twice as Rich as Bolivia?". Rebuild in `videos/rich-long` reusing scenes + add race scoreboard.
3. Optional: Congo Short fixed script (drop the Columbia from "COMBINED").

## Older pending
- Haskell Short awaiting recording; Greenland and Haiti Short endings need rewrites.
- Ask the user which posted long-form held ~2 min and get its retention graph.

## Workflow reminders
Voice: ElevenLabs Jon, 1.2x via `tools/align_vo.py`. Build: `tools/build_html.py`, stills `tools/render.cjs stills`, render `tools/render.py` (~10 min), SFX `tools/make_sfx.py`, captions `tools/make_captions.py`. QA 3 passes (stills, timing, final mp4 frames + -14 LUFS). Commit + push, then send files with titles (5-8 + pick), description, pinned comment, Related video.
