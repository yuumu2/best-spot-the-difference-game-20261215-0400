[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuumu2/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuumu2/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Competition:** [make.fun/bounty/best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# SECOND PROOF

The apprentice's proof is still wet: a visible dry-front sweeps left-to-right across the prints, and any difference you seal ahead of it scores triple, so the drying ink decides where you look first.

**9 SCENES · 111 DIFFERENCES · 36 BANDS · 3 SETS**

## How to play

Compare the master on the left with the wet proof on the right. Click a difference on either print to stamp both. A glossy seal earned 30 points. A cracked seal earned 10. A missed click costs 5 points and moves the drying line forward by 4 percentage points.

The four rows of pips track horizontal bands A–D, from top to bottom. Finish a band to earn 25 points and one ink drop. You start each scene with two drops plus any you banked, and can hold five.

- **Loupe** spends one drop to circle the nearest remaining change ahead of the line, or the nearest behind it if none remain ahead. That find earns 10 points.
- **Re-wet** spends one drop to move the line back by 15 percentage points.

Clear the print before it dries to earn two points per percentage point still wet. At results, click **Bank** to choose how many drops to carry forward, up to two. Each remaining drop earns 15 points.

**FIND 10 · WET ×3 (=30) · PULL +25 · BLOT −5 · WET-LEFT ×2 · INK CASH +15**

## Run locally

Run `node serve.ts` from the repository root and open [http://localhost:8080](http://localhost:8080). No dependency installation is needed. Use a recent Node.js release with native TypeScript support.

Run `node tools/census_check.js` to verify the scene counts, geometry, and Harbor placements. To build the submission locally, run `MAKEFUN_OUTPUT_DIR=/tmp/spotdiff_out node main.ts`.

## File structure

| Path | Contents |
| --- | --- |
| `game/index.html`, `game/styles.css`, `game/src/main.js` | Canvas host, page styling, and game loop |
| `game/src/config/`, `game/src/core/` | Set rules, session, scoring, ink, and hints |
| `game/src/scenes/`, `game/src/render/` | Nine scene definitions, carved illustration, seals, and score displays |
| `game/src/input/`, `game/src/audio/`, `game/src/util/` | Pointer mapping, synthesized effects, seeded randomness, and easing |
| `game/src/debug/stage_timeline.js`, `shots.json` | Frozen Harbor replays and capture names for `?shot=1` through `?shot=4` |
| `screenshots/` | Image files included in the dossier, with the cover first in filename order |
| `tools/census_check.js` | Independent checks against the locked census |
| `serve.ts`, `main.ts`, `vendor/makefun-game.ts` | Local server, submission builder, and make.fun dossier library |
