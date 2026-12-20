# EMBERLINE — Ash-Front Rescue Flying Boats

![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)
![rank](https://make.fun/badge/best-flight-game-20261219-1200/hioraeriska/emberline-ash-front-rescue/rank.svg)
![reward](https://make.fun/badge/best-flight-game-20261219-1200/hioraeriska/emberline-ash-front-rescue/reward.svg)

A complete flight game for the [make.fun](https://make.fun) best-flight-game bounty.
You fly a twin-radial rescue flying boat through a volcanic archipelago as an ash
front closes in: thread smoke gates, scoop lagoon water, douse fires, winch raft
crews aboard, nurse a damaged flap home on bingo fuel, and land on the lagoon
strip before the wall arrives.

- 10 sorties, 4 aircraft, 21 refits, 24 medals
- Chase view and lit cockpit (C), speed/altitude tapes, heading tape, six gauges
- Fuel, water tank, hull and per-surface damage turn every sortie into decisions
- Radio dialogue and 1/2 decision cards under an ash-front countdown
- Static files only, no network: open `game/index.html` in desktop Chrome

Controls: arrows/WASD fly, Shift/Ctrl throttle, Space scoop/drop, W winch,
1/2 decide, C cockpit, H hangar, P pause, M mute.

Hand-in: `node main.ts` copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` via `vendor/makefun-game.ts`.

MIT licensed. Original idea, art, names and sounds.
