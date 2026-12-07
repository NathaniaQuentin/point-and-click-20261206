[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/NathaniaQuentin/point-and-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/NathaniaQuentin/point-and-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# The Lantern Keeper — a point-and-click tale of one storm, one lamp, and one apprentice

Mira, the lighthouse keeper's apprentice, has one night to light the great
lamp before the little ship out in the storm reaches the rocks. The brass key
is on Bram's desk, the oil can is locked in the sea-chest, and old Bram
remembers everything you do — ask him, and his answer changes as the night's
work gets done.

## How to play

- **Click a hotspot** to walk there: the brass key, the locked sea-chest,
  the great lamp, old Bram, Mackerel the cat, the storm window, the brass
  gears. Mira walks over and the hotspot answers.
- **Take items in hand:** click the brass key or the oil can in your satchel
  (bottom strip), then click where it belongs — the key opens the sea-chest,
  the oil lights the lamp.
- **Bram remembers:** talk to him before the key, after the key, after the
  chest, after the oil — a different line each time, and a hint when you
  are stuck.
- **Keys:** `1` / `2` pick satchel items, `Esc` dismisses dialogue,
  `R` restarts, `Enter` starts.
- **Win:** light the lamp and watch the beam find the ship through the rain.

## Play it

Serve `game/` with any static HTTP server and open `index.html` — no install,
no network. For example:

```
node serve.ts
```

or

```
python3 -m http.server --directory game 8080
```

## Files

- `game/index.html` — the page shell
- `game/styles.css` — the dark-room look
- `game/src/main.js` — boot, the loop, clicks, and the title/win screens
- `game/src/config.js` — the room, the palette, and where everything sits
- `game/src/state.js` — what Mira carries and what Bram remembers
- `game/src/scene.js` — the painted room: storm window, lamp, desk, chest
- `game/src/character.js` — Mira, old Bram, and Mackerel the cat
- `game/src/hotspots.js` — what can be clicked and what it is called
- `game/src/dialogue.js` — the talking, and the dialogue box
- `game/src/inventory.js` — the satchel strip and its two objects
- `game/src/puzzles.js` — the three steps: key, chest, lamp
- `game/src/sound.js` — every sound, synthesized with WebAudio
- `game/src/input.js` — mouse and keyboard
- `game/src/shots.js` — the screenshot scenes: `?shot=start|play|end`
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json`
- `vendor/makefun-game.ts` — the dossier house's library, unchanged from the kit

## Screenshots

`shots.json` takes them from the staged scenes: `?shot=start`, `?shot=play`,
and `?shot=end`, each with `&seed=1`. All three are real renders of the
game's own code: the title over the room, the oil can in hand at the lamp,
and the lit lamp with the beam out over the water.
