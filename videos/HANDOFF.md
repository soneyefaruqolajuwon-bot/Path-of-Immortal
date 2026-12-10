# Atlasly handoff (Dec 8, 2026)

Repo: soneyefaruqolajuwon-bot/Path-of-Immortal, branch `claude/blender-editing-connection-5ixl6x`. House rules live in `CLAUDE.md` (read first).

## Done
- **Bolivia beach Short** (`videos/beach-short/out/beach_short.mp4` + `_tiktok.mp4`, 0:52, -14.2 LUFS): BUILT Dec 10. New structure (second-person road trip, no analogy slot). Title pick "Bolivia Has a Beach… in Peru"; Related video = Rich vs Poor. Voice split with `tools/align_pauses.py` (pause matching; no pocketsphinx in the sandbox); scenes key off word times in `src/tl_data.js` (written by render.py), captions auto-built from the script. The 2010 Ilo protocol was never ratified (Peru's Congress archived it): don't claim Bolivian warships sail there.
- **Svalbard re-cut** (`videos/svalbard-v2/out/svalbard_v2.mp4`, 4:53, -14 LUFS, same thumbnail). Title chosen by user: "The Arctic Island Where Anyone Can Live Without a Visa". Description + chapters + pinned comment given. Old Svalbard long-form to be made private.
- **Rich vs Poor** (`videos/rich-long/out/rich_long.mp4`, 4:31, -14.0 LUFS, thumbnail `out/rich_long_thumbnail.jpg`): REBUILT Dec 9 on a brand-new script + full re-record (Jon, ElevenLabs). Structure: Chile vs Bolivia through-line; the map deals 3 cards (sideways continent / easy water / mild weather) revealed one by one; tie -> Chile 1-0 (Antofagasta callback) -> 2-0 (climate) -> verdict "Bolivia: none" only at ~4:20. Built because Svalbard showed the title question must stay open to the end. Old storyboard reused via `tools/make_anchors.py` (old vs new words -> anchors); new reveals are real-time in `scene.js` (`REAL()`, `WT()`, `overlays()`), driven by `src/tl_data.js` written by `render.py`. pocketsphinx is NOT installed in the sandbox: the take was split with `tools/align_pauses_1_phrases.py` + `_2_cut.py` (pause matching). `recut.py` deleted (old take). Post: long-form first, then set it as the Congo Short's Related video.
- **Congo Short** POSTED Dec 9 as "Why Can't Ships Sail Into Africa?": 1.8K views in 9 h, 91.8% avg viewed (#2 of last 10). Columbia fix via its `tools/recut.py`. Set Related video = Rich vs Poor once live.
- **Svalbard re-cut** posted: 3.9% CTR, 2:11 average (44.6%). The graph shows drops at 0:00–0:21 (100→58%, the title was paid off in the first 13 s) and ~0:38 (→44%, a history-lesson announcement), then flat. The earlier '1:45 cliff' guess was WRONG. Lesson in CLAUDE.md.
- CLAUDE.md updated: pick the best format per topic (race, investigation, before/after, myth-buster, journey, what-if); learn from each video's data; let the full answer build to the end; 4+ min AVD target for long-forms.

## Waiting on the user (recordings)
1. **Short: "Bolivia Has a Beach… in Peru"** (script in chat; Bolivia Mar, 1992 Fujimori/Paz Zamora, ~3 mi near Ilo, 99 yrs to 2091, never built; 2010 Acta de Ilo let Bolivian navy ships into Ilo). End card: "WOULD YOU VACATION ON BOLIVIA'S BEACH? 👇". Build 9:16 YouTube + TikTok.
2. **ON HOLD: Rich vs Poor long-form v2: "the quinoa race"** (script in chat, ~5.5 min). Two sacks of quinoa from Lake Titicaca (Peru vs Bolivia) race to Los Angeles; Tambo Quemado border, 1879 war, 1904 treaty/Arica, ICJ 2018 (12-3), UN landlocked costs 27-60%, Congo rapids, Peru's coastal quinoa overtaking Bolivia (2014), smuggling claim, Boliviamar beach, navy on a lake. Recommended title: "Why Is Peru Twice as Rich as Bolivia?". Rebuild in `videos/rich-long` reusing scenes + add race scoreboard.

## Older pending
- Haskell Short awaiting recording; Greenland and Haiti Short endings need rewrites.
- Ask the user which posted long-form held ~2 min and get its retention graph.

## Workflow reminders
Voice: ElevenLabs Jon, 1.2x via `tools/align_vo.py`. Build: `tools/build_html.py`, stills `tools/render.cjs stills`, render `tools/render.py` (~10 min), SFX `tools/make_sfx.py`, captions `tools/make_captions.py`. QA 3 passes (stills, timing, final mp4 frames + -14 LUFS). Commit + push, then send files with titles (5-8 + pick), description, pinned comment, Related video.
