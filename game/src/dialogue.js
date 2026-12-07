// The Lantern Keeper — the talking: Bram remembers everything Mira does,
// and his lines change as the night's work gets done.

import { DIALOGUE_BOX, PALETTE } from './config.js';
import { sound } from './sound.js';

/** Bram's line for the night's current step: he never repeats the first one. */
export function bramLine(state) {
  const f = state.flags;
  if (f.lampLit) return 'There she burns, girl. The ship will see us now. You did that.';
  if (f.hasOil) return 'The oil is in your hands now, Mira. The lamp is thirsty — give it a drink.';
  if (f.cabinetOpen) return 'There is the oil can, in the chest where your mother left it. Mind the spout.';
  if (f.hasKey) return 'You found the key. The sea-chest by the lamp — it has waited ten years to open.';
  return 'Storm is coming in fast, Mira, and the lamp is dark. The key is on my desk, somewhere under the books.';
}

/** Show a line in the dialogue box, with a small talk blip. */
export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
  sound.talk();
}

/** Wrap text to lines that fit `maxWidth`, in the dialogue font. */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

/** The dialogue box at the bottom of the room, speaker name in brass. */
export function drawDialogue(ctx, state) {
  if (state.dialogue === null) return;
  const box = DIALOGUE_BOX;
  ctx.fillStyle = PALETTE.dialogueBg;
  ctx.fillRect(box.x, box.y, box.width, box.height);
  ctx.strokeStyle = PALETTE.dialogueEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.width, box.height);
  // A little brass corner for the speaker.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(box.x, box.y, 4, box.height);

  ctx.fillStyle = PALETTE.brassLight;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(state.dialogue.speaker, box.x + 22, box.y + 26);

  ctx.fillStyle = PALETTE.text;
  ctx.font = '18px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, box.width - 44);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, box.x + 22, box.y + 54 + i * 24);
  });
}
