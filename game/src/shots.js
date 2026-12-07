// The Lantern Keeper — the screenshot scenes behind ?shot=start|play|end.
// Each one sets the real game state directly, so the frame is what the game
// really looks like at that moment, and the same shot always gives the same
// frame: the clock is frozen, the lightning is fixed, nothing is random.

import { bramLine, say } from './dialogue.js';

/**
 * Put `game` into the named scene and return the screen to show.
 * start: the title over the room, Bram's opening line in the dialogue box.
 * play: mid-puzzle — key taken, chest open, oil can in hand, Mira at the lamp.
 * end: the lamp lit, the beam out, the win banner over the room.
 */
export function stageShot(name, game) {
  const state = game.state;
  if (name === 'play') {
    state.screen = 'play';
    state.time = 2.5;
    state.lightning = 0.25;
    state.flags.hasKey = true;
    state.flags.cabinetOpen = true;
    state.flags.hasOil = true;
    state.selected = 'oil';
    state.mira.x = 820;
    state.mira.targetX = 880;
    state.mira.face = 1;
    state.mira.walking = false;
    state.dialogue = { speaker: 'Bram', text: bramLine(state) };
    return;
  }
  if (name === 'end') {
    state.screen = 'win';
    state.time = 4;
    state.lightning = 0;
    state.flags.hasKey = true;
    state.flags.cabinetOpen = true;
    state.flags.hasOil = true;
    state.flags.lampLit = true;
    state.flags.won = true;
    // A night like the one this shot stands for: a minute and a half of
    // looking, fourteen clicks to get there.
    state.startedAt = -86;
    state.winAt = 4;
    state.clicks = 14;
    state.beamAngle = -0.35;
    state.mira.x = 860;
    state.mira.face = 1;
    state.dialogue = null;
    return;
  }
  // Any other name is the start scene.
  state.screen = 'title';
  state.time = 2.5;
  state.lightning = 0;
  state.mira.x = 640;
  state.mira.face = 1;
  state.dialogue = { speaker: 'Bram', text: bramLine(state) };
}
