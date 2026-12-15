[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuumu2/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuumu2/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Competition:** [make.fun/bounty/best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# SECOND PROOF

The apprentice's proof is still wet: a visible dry-front sweeps left-to-right across the prints, and any difference you seal ahead of it scores triple, so the drying ink decides where you look first.

**9 SCENES · 111 DIFFERENCES · 36 BANDS · 3 SETS**

## How to play

Click a difference on either print to seal it on both. Wet finds earn 30 points and dry finds earn 10. A wrong click costs 5 points and advances the dry-front by 4 percentage points. At 100% dry, the print is fixed and the errata reveal what you missed.

Spend one ink drop on **LOUPE** to circle a difference on both prints. That find earns the dry rate. Spend one on **RE-WET** to push the front back 15 percentage points.

Seal every difference in a horizontal band to pull it for 25 points and one ink drop, up to five drops. Clear the print early for two points per wet percentage point remaining. Bank up to two leftover drops for the next scene or cash them for 15 points each. The final scene cashes every drop.

**FIND 10 · WET ×3 · PULL +25 · BLOT −5 · WET-LEFT ×2 · INK CASH +15**

## Run locally

Run `node serve.ts` from the repository root and open [http://localhost:8080](http://localhost:8080). Append `?shot=1` through `?shot=4` to view the four staged Harbor proofs.

## Files

- `game/index.html` and `game/src/main.js` start the canvas game.
- `game/src/scenes/` holds the nine prints and their differences. `game/src/render/` draws the artwork and controls.
- `game/src/core/` manages the clock, ink, scoring and scene progression. `config/` and `util/` supply shared settings and helpers.
- `game/src/input/`, `audio/` and `debug/` handle clicks, generated sound and staged replays.
- `shots.json` maps proof URLs to the images in `screenshots/`.
- `node tools/census_check.js` checks the scene data. `node main.ts` packages the game and screenshots and builds the dossier in `MAKEFUN_OUTPUT_DIR` (default `/output`).
