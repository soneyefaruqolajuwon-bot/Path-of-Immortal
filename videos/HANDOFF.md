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

## Rich vs Poor remake (videos/bolivia-lost) — Dec 10, 2026
- Title kept: "Why Are Some Countries Rich and Others Poor?" — now answered through Chile vs Bolivia (the opening states the 4× gap; the ending answers the title: where you sit / what's under your feet / what you do with both).
- 5:50, 18 beats, −14.2 LUFS. out/bolivia_lost.mp4 + out/thumbnail.png ("4× RICHER / WHY?").
- Voice = first take + 4 fact fixes + 15 new story lines + 1 framing line, spliced in pauses: tools/make_take.py → tools/assemble.py → tools/align_pauses.py vo/take_full.mp3 → tools/set_beats.py → tools/render.py.
- Fact fixes made: quintal ≈ 100 lb (not 100 kg); "every mile of that coast" (the Puna went to Argentina, 1899); copper "half" is the modern region (Escondida sits south of the old 24°S border — line cut); "helps pay them" not "a big share".
- Story beats: no Bolivian warships in 1879 (letters of marque), Abaroa at Topáter (Mar 23 = Día del Mar), Huáscar captured off Angamos, Daza's wine march + Camarones, 1904 treaty, nitrate (Peru's Tarapacá richer), Haber, Chuquicamata (Guggenheims 1915, unanimous 1971), Luksic great-grandson, Salar de Atacama lithium (San Pedro = Abaroa's birthplace), Charaña 1975, ICJ 12–3.
- When posted: make the OLD Rich vs Poor upload private (same title); set Related video on the Congo + beach Shorts to this one; ask for the old video's retention graph.

## Joan of Arc Short (videos/joan-short) — Dec 10, 2026
- "Why Isn't France Part of England?" 1:09.5, rewind/fast-forward structure (today's map → rewind to 1429 → Joan → fast-forward to Calais 1558 → "King of France" on paper until 1801).
- out/joan_short.mp4 (YouTube, subscribe chip) + out/joan_short_tiktok.mp4 (SEARCH: ATLASLY). −14.4 LUFS.
- Characters: joan (banner, royal lis cape), charles / charles_king, henry (boy king, St George cape), eng_soldier, fra_soldier. 1429 zones are approximate (England + Burgundian allies, clipped to France).
- If it passes 3K views: plan the Joan long-form (user's call).

## Slave trade long-form (videos/slave-trade-long) — Dec 11, 2026
- "Where Did the Slave Ships Really Go?" 4:05 (voice ~3:52 at 1.2x + end card). Structure: two numbers that don't add up (388,000 landed in the US vs ~3.95M enslaved by 1860), opened at 1:05 and closed at 3:30. Cold open = the Clotilda burning on the Mobile River (1860), callback at 3:48, ending in Africatown + the 2019 find.
- Tone rules for this one: no humor; captives are never cartoon characters (silhouettes + numbers only); caped characters only for countries (prt, esp, gbr, fra, nld, usa_law, gbr_law, bra_law).
- out/slave_ships.mp4 (−14.0 LUFS). Thumbnail NOT final (user's call): candidates out/thumbnail.png (fire arrows + ONLY 4%?) and out/thumbnail_fire.png (burning Clotilda + THE LAST ONE). Scripts: tools/thumb.py, tools/thumb_fire.py.
- Voice: vo/take1.mp3 = the real slave-trade take (Dec 12, includes the two fixes); aligner ratios all 0.75–1.5. The Bolivia take uploaded by mistake is kept in vo/wrong_bolivia/. Final out/slave_ships.mp4 4:05, −13.8 LUFS.
- Script fixed Dec 11: Cuba (not Brazil) kept importing longest (to 1867); ~1M moved south 'from states like Virginia and Maryland… Most of them were sold' (≈2/3 via the trade).
- Sources: SlaveVoyages (12.5M / 10.7M / 1.8M died / 388,747 to N. America / Brazil ~4.86M; Portugal 5.8M, Britain 3.3M), 1860 census 3.95M, ~1M domestic trade 1810–60 (EJI), São Tomé (settled 1486, top sugar producer 1530s), Clotilda (NMAAHC, NatGeo, AHC 2019).

## Slave trade companion Short (videos/slave-short) — Dec 12, 2026
- "Only 4 in 100" 61 s, 9:16. 100 silhouettes split across the Atlantic map: USA 4 · Spain's colonies 12 · Caribbean 37 · Brazil 45 · elsewhere 2 (shares of the ~10.7M who survived). Sugar → births vs deaths → ships 1550–1850 → Brazil ~4.9M, 12× the US → 1888.
- out/slave_short.mp4 + out/slave_short_tiktok.mp4 (−14.5 LUFS). Scene = joan-short helpers + slave-trade-long helpers (flames/schooner/figureSil/flow) + src/story.js; built by `cat`.
- Gotcha: set_beats.py only rewrites BEATS in render.py if the line ends with "]   # comment" — otherwise frames use the old storyboard clock (first render here was scrambled because of it).

## america-bought-long — "How Did America Buy Half Its Land?" (Dec 12, 2026)
- 16:9, 9:01 (540.9 s), −14.0 LUFS, out/america_bought.mp4; thumbnail out/thumbnail.png (tools/thumb.py).
- 36 beats; src/scene.js = /tmp/scene_head.js (bolivia-lost scene.js lines 1–148) + joan-short scene.js lines 35–41 (castle/poleFlag2) + src/story.js.
- Through-line: land meter + total paid (top right), steps 23→25→40→41→57% and $15M→$55.45M (meter()/MSTEPS in story.js).
- Purchase regions are rough lon/lat polygons (REG) clipped to the 'usa' outline.
- TLD word tokens keep apostrophes ("didn't", "polk's", "napoleon's").
- Paired Short: Diomede (not recorded yet); set it as the Related video.

## diomede-short — "Russia and the US Are 2.4 Miles Apart" (Dec 12, 2026)
- 9:16, 56.3 s, −14.1 LUFS: out/diomede_short.mp4 + out/diomede_short_tiktok.mp4. Companion to america-bought-long (set it as the Related video).
- Second-person structure: you stand on Little Diomede (horizon view), top-down islands map for the treaty and Date Line, then walk to Tuesday.
- scene.js = slave-short scene.js lines 1–12 + src/story.js + slave-short scene.js lines 171–189. alaskaPath() = GEO.usa[1].
- Dec 12: added 3 user-supplied public-domain documents (assets/doc_*.jpg, docPhoto()): Louisiana handover 1804 (B11), Alaska $7.2M check (B32), 1868 transfer report (B33). build_html now also bundles assets/*.jpg.

## continents-short — "How Many Continents Are There?" (Dec 13, 2026)
- 9:16, 63.0 s, −13.6 LUFS (mix came out at −15.1; +1.1 dB with a limiter afterwards): out/continents_short.mp4 + _tiktok.mp4.
- One morning, five classrooms (teachers in flag capes: tools/make_assets.py → t_usa/t_mex/t_esp/t_rus/coubertin) → the rule → 1913 flag → callback to the Mexico board.
- Continents are painted by rough lon/lat polygons (CONT) clipped to the 'wide' land. The Olympic rings logo is NOT drawn (trademark): the flag shows five labeled continent badges instead.
- Aligner gotcha: "Just mountains… and a line" has no real pause, so the "…" split shifted beat 05/06. Fixed by writing a comma in tools/script.txt (the tagged script is unchanged).

## baarle-short — "Your Front Door Picks Your Country" (Dec 14, 2026)
- 9:16, 62.9 s, −14.1 LUFS: out/baarle_short.mp4 + out/baarle_short_tiktok.mp4. Built from the diomede-short tools; scene.js = src/_head_part.js + src/story.js + src/_tail_part.js (build_html.py concatenates).
- New Shorts rule from channel data (Dec 14): the first line IS the surprise (Loophole/North Korea Short 73.5% stayed vs 49–52% for slow scene/belief openers). Hook text is on screen from frame 0.
- Voice split with align_pauses.py; needed "So today…" and "steps, so" punctuation in script.txt to cut on the right pauses.
- whisky-short already existed (rendered, posting status unknown): don't pitch the Whisky War again.

## kuril-short — "Russia and Japan Never Made Peace" (Dec 14, 2026)
- 9:16, 46.4 s, −14.0 LUFS: out/kuril_short.mp4 + out/kuril_short_tiktok.mp4. All on the map (Baarle lesson). Date-stamp calendar device carries 1945.
- Map data: tools/build_geo.cjs builds src/geo_data.js from npm world-atlas (Natural Earth 10m) — Natural Earth's S3 isn't reachable from the sandbox, npm is. Install with `npm i world-atlas@2 topojson-client` in /tmp/geo and run with NODE_PATH=/tmp/geo/node_modules.
- Baarle Short data (Dec 14): 59.8% stayed, 0:29 avg of 63 s — mid sagged on non-map scenes + back-to-back history; rule added to CLAUDE.md.
