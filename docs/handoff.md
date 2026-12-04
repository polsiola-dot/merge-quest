# Handoff: Merge Quest

For a new session (or you at your computer) to pick up exactly where this one
stopped. Written 4 Dec 2026. Read this first, then `docs/roadmap.md`.

## What this is
**Merge Quest**: a single-file canvas puzzle game (`index.html`, about 4,400 lines), a
PWA with a service worker. You shoot number tiles into columns; equal touching
tiles merge (groups merge upward, ×2 per extra block). It has Endless, 48 levels in
3 worlds, a daily challenge, a shop, a Quest Log and a story.

- **Live:** https://polsiola-dot.github.io/merge-quest/ (every push to `main` deploys via GitHub Pages, about a minute)
- **Repo:** `polsiola-dot/merge-quest` (public). Merge Blaster (the older endless game) lives in `polsiola-dot/pol` on Netlify, which is waiting on its credits; nothing to do there.
- **Owner's style:** not a developer. Wants plain-language explanations, screenshots/videos of changes, short summaries, and options before big decisions. Plays on an Android phone; carries the project to a home computer for the store builds.

## Status of every phase
| Phase | State |
| --- | --- |
| 1 Levels, 2 Rewards, 3 Variety / 3b Frost Peaks | built and playtested |
| 3c Audio | home music done; **placeholder sound effects** (synth, code-made) done; real SFX not yet made |
| 4 Story: Rebuild the Kingdom | built with **placeholder art** (world banners stand in) |
| 6 Quest Log | built |
| 5 Store release | **not started**, next |
| Painted art | done: home scene, world scenes, level-map banners, board textures, 4 characters with poses, 63 icons |

## Run and test
```bash
cd merge-quest
npx serve .                     # or just open index.html (it works from disk)
node tools/sim.js 2 300         # Endless bot: must print "no errors"
node tools/levels.js 20         # plays all 48 levels 20 times; needs no errors, win rates near the table below
node tools/daily.js             # daily challenge bot
node tools/tests/ui.js          # interface checks: every line PASS
node tools/tests/frost.js       # Frost Peaks rules
node tools/tests/quest.js /tmp  # Quest Log; quest-rewards.js, story.js, sidekick.js, motion.js also here
node tools/tests/fit.js /tmp 390x844 360x740 320x640   # nothing may overflow at these screen sizes
node tools/tests/screens.js /tmp                        # screenshot tour (home, game, map, skins)
```
Playwright is needed (`npm i -D playwright`). **Run `tools/levels.js` after any change to how tiles are drawn or merged**; a signature change once broke every level and the Endless bot didn't notice.

Level win rates from the bot (a rough guide, it plays greedily with no boosters): tutorials 100%; Hard levels 15, 30, 34, 42 about 30-55%; Super Hard 20, 35, 47 about 15-25%.

## How the code is organised (all in `index.html`)
- State saves to `localStorage`, keys prefixed `mergeQuest.` (save, levelSave, dailySave, progress.v1, coins, inventory, skins, style, quest.v1, story.v1, audio.v1, motion.v1, bounties.v1, thawed.v1, daily.v1).
- Blocks: stones are -2/-1, frozen blocks `F(v)` = -2v, Wild Tile = 1.
- Endless launch pool slides up from 4K (`pool()`, `poolSpeed = 2`); levels use their own pools.
- Painted art is in `art/` (bg, chars, icons) as WebP; `ic('name')` puts an icon inline anywhere.
- `buddyCtl` runs the home characters, `side` runs the game-screen sidekick, `sfx` and `music` do audio, `Q`/`QUESTS` is the Quest Log, `STORY` the story.
- **Every change to files needs the service-worker cache name bumped** in `sw.js` (`merge-quest-vNN`, currently v24), and new art files need adding to its `ART` list. The app checks for updates on its own and reloads on the home screen.
- `docs/roadmap.md` holds the design rules: no lives, no timers, no loot boxes, nothing expires, no paid shortcuts to complete anything.

## Art pipeline (Gemini images, already used)
Prompts: `docs/*-prompts.md`. Scripts: `tools/cut-art.py` (backgrounds), `tools/cut-poses.py` (character poses), `tools/cut-icons.py` (icon sheets), shared `tools/keying.py` (removes the flat key colour, with a no-shadow mode for icons). All need `pip install pillow numpy scipy fonttools brotli`.

## Open items, most useful first
1. **Phase 5 store release** (below).
2. **Story art:** make the restored + wrecked scene pairs and the three friends (Sixteen, Thirty-Two, Sixty-Four) from `docs/story-prompts.md`; then align the restore areas in `STORY` to the real pictures and replace the recoloured-purple stand-ins.
3. **Real sound effects** (prompts in `docs/sound-prompts.md`; drop files in `sfx/` and list them in `sfx/index.json`), plus the calm gameplay music loop (prompt given; none made yet).
4. Small leftovers: board pop-up messages (stone rolled in, snowfall) and the 💥 / ❄️ floaters are still emoji; restarts currently cost a win-streak try (one-line change if free restarts are wanted); the Rive prototype in `rive/home-cast/` still shows the old drawn characters (rebuild from the painted poses only if going the Rive route).
5. Ideas the owner parked: Deep Ice (a frozen block thaws only when the adjacent merge makes its number), a Honey Hive world 4, Story chapters beyond 3.

## Phase 5: decisions already made
**Approach: wrap the web game with Capacitor.** No Unity, Unreal or Metal needed; to the stores it is a native app. Native rewrites (Swift / Kotlin, or a game engine) were considered and judged not worth it for a 2D puzzle game.

| Need | Decision |
| --- | --- |
| App shell | Capacitor 8 (iOS needs Xcode 26+, Android targets API 36) |
| Saved progress | on the device. In the app, save through Capacitor **Preferences** (a web view's storage can be cleared when space is low); cloud save (Play Games / iCloud / Firebase) is a later update; **no server at launch** |
| Ads | **AdMob**, rewarded ads first ("watch an ad for coins / to continue"), an occasional interstitial between levels never mid-level, no banners; EU/UK consent prompt and Apple's tracking prompt |
| Purchases | **RevenueCat** + store products: coin packs (consumable), Remove ads / VIP (one-time), restore-purchases button; stores take 15% under $1M a year |
| Accounts | Apple $99 a year, Google $25 once; start verification early |
| Builds | an iPhone build needs a Mac with Xcode, or a cloud build service; Android Studio on any computer |
| Native polish | app icon + splash, haptics, keep-awake, safe areas/notch, pause audio in background, privacy policy page, Data safety / App Privacy forms, age ratings |
| Testing | Google closed test (check the current tester rule) and Apple TestFlight before production |
Icons for coin packs, gift, rewarded ads, remove ads and VIP are ready in `art/icons` (sheet 7).

Needs the owner's computer/accounts: signing in to the developer accounts, a Mac or cloud build, real-device testing, store listings and screenshots.

## Suggested first steps at the computer
1. Clone the repo, run the tests above, open the game.
2. Create the Apple and Google developer accounts (verification takes days).
3. `npm i @capacitor/core @capacitor/cli`, `npx cap init`, add `ios` and `android`, point the web folder at the game files (index.html, sw.js, manifest, fonts, music, sfx, art).
4. Switch saving to Capacitor Preferences behind the existing `store` helper (one place: `const store = {...}` near the top of the script).
5. Add AdMob rewarded ads, then RevenueCat; wire the ready icons into new Shop screens.
