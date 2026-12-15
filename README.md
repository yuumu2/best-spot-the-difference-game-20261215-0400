[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuumu2/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuumu2/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Competition:** [make.fun/bounty/best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# SECOND PROOF

## The twist

The apprentice’s proof is still wet. A dry-front sweeps from left to right. Seal a difference ahead of it to score triple. Behind it, the ink is dry and the same find earns 10 points.

## How to play

1. Compare the master proof on the left with the apprentice’s print on the right. Click a difference on either proof to seal it.
2. Watch the dots for bands A–D. Seal every difference in a band to pull it and earn 25 points and one drop of ink.
3. Spend a drop on **Loupe** to circle a clue on both proofs, or **Re-wet** to push the front back 15 percentage points. A loupe find always earns 10 points.
4. Aim carefully. A missed click leaves a blot, costs 5 points and advances the front 4 percentage points.
5. Find every difference before the ink dries. When the scene ends, bank up to two unused drops for the next print and cash in the rest.

## Scoring rate card

**FIND 10 · WET ×3 · PULL +25 · BLOT −5 · WET-LEFT ×2 · INK CASH +15**

Each percentage point still wet earns 2 bonus points. Finish with 14% wet and cash in two drops for 28 + 30 = 58 extra points.

**9 SCENES · 111 DIFFERENCES · 36 BANDS · 3 SETS**

## Run locally

Run `node serve.ts` from the repository root and open [http://localhost:8080](http://localhost:8080).

## Structure

- `game/` contains the playable site. Under `game/src/`, `config/` defines rates and sets, `core/` handles play and scoring, and `render/` draws the proofs and controls.
- `screenshots/` holds the four competition images. `shots.json` describes the shots.
- `serve.ts` runs the local server. `main.ts` copies the game and screenshots into the output directory and builds `dossier.json`.
