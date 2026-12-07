// The Lantern Keeper — the puzzles: what happens when Mira reaches a
// hotspot. Three steps, in order: the key, the chest, the lamp. Bram
// remembers each one, and the lamp only burns when the oil reaches it.

import { bramLine, say } from './dialogue.js';
import { sound } from './sound.js';

/**
 * Run the action for hotspot `id` once Mira has walked to it. Returns
 * nothing; it changes flags, opens dialogue, and plays sounds.
 */
export function actOnHotspot(state, id) {
  const f = state.flags;
  state.walkAction = null;

  if (id === 'key') {
    if (f.hasKey) return;
    f.hasKey = true;
    sound.pickup();
    say(state, 'Mira', 'A brass key, still warm from the candle. This must open something.');
    return;
  }

  if (id === 'cabinet') {
    if (!f.cabinetOpen) {
      if (state.selected === 'key') {
        f.cabinetOpen = true;
        state.selected = null;
        sound.unlockChest();
        say(state, 'Mira', 'The lock gives way — and there, in the straw, is the oil can.');
      } else if (f.hasKey) {
        sound.denied();
        say(state, 'Mira', 'Locked fast. The keyhole is shaped like a little brass key — I should take the key in hand first.');
      } else {
        sound.denied();
        say(state, 'Mira', 'Locked fast, and the keyhole is shaped like a little brass key. Where would Bram keep it?');
      }
      return;
    }
    if (!f.hasOil) {
      f.hasOil = true;
      sound.pickup();
      say(state, 'Mira', 'The oil can, heavy and full. Mother left it here ten years ago, and it still sloshes.');
    } else {
      say(state, 'Mira', 'Only straw and the smell of salt left in the chest now.');
    }
    return;
  }

  if (id === 'lamp') {
    if (f.lampLit) {
      say(state, 'Mira', 'The lamp burns steady, and the beam finds the ship through the rain.');
      return;
    }
    if (state.selected === 'oil') {
      f.hasOil = true; // the can stays in the satchel; the lamp drinks from it
      f.lampLit = true;
      f.won = true;
      state.selected = null;
      state.winAt = state.time;
      sound.lampOn();
      say(state, 'Mira', 'Light! Oh — light! The beam is out over the water!');
      setTimeout(() => {
        if (state.flags.won) state.screen = 'win';
      }, 1600);
    } else if (f.hasOil) {
      sound.denied();
      say(state, 'Mira', 'The lamp is dry as bone. I have the oil can — I should take it in hand first.');
    } else {
      say(state, 'Mira', 'The great lamp, cold and dark. It needs oil, and I have none yet.');
    }
    return;
  }

  if (id === 'bram') {
    say(state, 'Bram', bramLine(state));
    return;
  }

  if (id === 'cat') {
    f.metCat = true;
    state.catAt = state.time;
    sound.purr();
    say(state, 'Mira', 'Mackerel purrs like a little engine. Even the cat knows a storm when it smells one.');
    return;
  }

  if (id === 'window') {
    if (Math.random() < 0.6) sound.thunder();
    say(state, 'Mira', 'The ship is still out there, fighting the swell toward the rocks. The lamp has to burn tonight.');
    return;
  }

  if (id === 'gears') {
    f.askedGears = true;
    say(state, 'Bram', 'Those gears turn the lamp so the beam sweeps. They turn on their own — the lamp is the part that needs a hand.');
  }
}
