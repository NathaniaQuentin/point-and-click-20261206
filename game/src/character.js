// The Lantern Keeper — the people: Mira the apprentice, old Bram in his
// chair, and Mackerel the cat on the rug. Silhouettes first, faces second.

import { PALETTE } from './config.js';

/** Mira: red cloak, dark hair, a satchel, walking with a small bob. */
export function drawMira(ctx, x, feetY, state) {
  const t = state.time;
  const walking = state.mira.walking;
  const bob = walking ? Math.abs(Math.sin(t * 10)) * 4 : Math.sin(t * 2) * 1.5;
  const top = feetY - 128 + bob;
  const face = state.mira.face;

  ctx.save();
  ctx.translate(x, 0);
  if (face < 0) ctx.scale(-1, 1);

  // Cloak: a bell that reads at a glance.
  const cloak = ctx.createLinearGradient(0, top, 0, feetY);
  cloak.addColorStop(0, PALETTE.cloak);
  cloak.addColorStop(1, PALETTE.cloakDark);
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(-16, top + 26);
  ctx.quadraticCurveTo(-30, top + 80, -26, feetY);
  ctx.lineTo(26, feetY);
  ctx.quadraticCurveTo(30, top + 80, 16, top + 26);
  ctx.quadraticCurveTo(0, top + 14, -16, top + 26);
  ctx.closePath();
  ctx.fill();

  // Cloak clasp.
  ctx.fillStyle = PALETTE.brassLight;
  ctx.beginPath();
  ctx.arc(0, top + 30, 4, 0, Math.PI * 2);
  ctx.fill();

  // Head and hair.
  ctx.fillStyle = PALETTE.skin;
  ctx.beginPath();
  ctx.arc(0, top + 12, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1e12';
  ctx.beginPath();
  ctx.arc(0, top + 8, 13, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-12, top + 22, 5, 12, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(12, top + 22, 5, 12, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // One eye, looking where she walks.
  ctx.fillStyle = '#1a1208';
  ctx.beginPath();
  ctx.arc(5 * face, top + 12, 2, 0, Math.PI * 2);
  ctx.fill();

  // Satchel on her hip.
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(-24, top + 66, 16, 20);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 2;
  ctx.strokeRect(-24, top + 66, 16, 20);

  // Feet, stepping when she walks.
  const step = walking ? Math.sin(t * 10) * 6 : 0;
  ctx.fillStyle = '#241a10';
  ctx.beginPath();
  ctx.ellipse(-8 + step, feetY - 3, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(8 - step, feetY - 3, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Bram: white beard, flat cap, pipe, asleep-ish until Mira needs him. */
export function drawBram(ctx, state) {
  const x = 500;
  const y = 452;
  const t = state.time;
  const talking = state.dialogue !== null && state.dialogue.speaker === 'Bram';

  // Shoulders and coat.
  ctx.fillStyle = '#3a4a3a';
  ctx.beginPath();
  ctx.ellipse(x, y + 58, 52, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head.
  ctx.fillStyle = PALETTE.skin;
  ctx.beginPath();
  ctx.arc(x, y + 6, 22, 0, Math.PI * 2);
  ctx.fill();
  // The beard: a white cloud down to his chest.
  ctx.fillStyle = PALETTE.beard;
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 8);
  ctx.quadraticCurveTo(x - 24, y + 44, x - 8, y + 58);
  ctx.quadraticCurveTo(x, y + 64, x + 8, y + 58);
  ctx.quadraticCurveTo(x + 24, y + 44, x + 18, y + 8);
  ctx.quadraticCurveTo(x, y + 18, x - 18, y + 8);
  ctx.closePath();
  ctx.fill();
  // Cap.
  ctx.fillStyle = '#4a3a28';
  ctx.beginPath();
  ctx.arc(x, y - 6, 22, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 24, y - 10, 48, 6);
  // Eyes, half-closed; open wide when he is talking.
  ctx.fillStyle = '#1a1208';
  const eyeH = talking ? 3 : 1.5;
  ctx.beginPath();
  ctx.ellipse(x - 8, y + 2, 3, eyeH, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 8, y + 2, 3, eyeH, 0, 0, Math.PI * 2);
  ctx.fill();
  // Pipe, with a curl of smoke.
  ctx.strokeStyle = '#2c1e12';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 22);
  ctx.lineTo(x + 30, y + 30);
  ctx.stroke();
  ctx.fillStyle = '#2c1e12';
  ctx.beginPath();
  ctx.arc(x + 32, y + 30, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220, 220, 220, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 32, y + 24);
  ctx.quadraticCurveTo(x + 38, y + 4 + Math.sin(t * 2) * 3, x + 30, y - 12);
  ctx.stroke();
}

/** Mackerel the cat: a ginger curl on the rug, tail flicking, purring. */
export function drawCat(ctx, state) {
  const x = 700;
  const y = 592;
  const t = state.time;
  const purring = state.flags.metCat && state.time - (state.catAt || 0) < 3;

  ctx.save();
  ctx.translate(x, y);
  // Curled body.
  ctx.fillStyle = '#c97e3f';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#8a5420';
  ctx.lineWidth = 3;
  for (const ox of [-18, -6, 6, 18]) {
    ctx.beginPath();
    ctx.moveTo(ox, -12);
    ctx.lineTo(ox, 10);
    ctx.stroke();
  }
  // Head, resting on its paws.
  ctx.fillStyle = '#c97e3f';
  ctx.beginPath();
  ctx.arc(30, -6, 12, 0, Math.PI * 2);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(22, -14);
  ctx.lineTo(26, -24);
  ctx.lineTo(31, -15);
  ctx.closePath();
  ctx.moveTo(32, -15);
  ctx.lineTo(37, -24);
  ctx.lineTo(41, -14);
  ctx.closePath();
  ctx.fill();
  // Closed eyes, content.
  ctx.strokeStyle = '#4a2c10';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(26, -6, 3, Math.PI, 0);
  ctx.arc(35, -6, 3, Math.PI, 0);
  ctx.stroke();
  // Tail, flicking slowly.
  const flick = Math.sin(t * 1.2) * 6;
  ctx.strokeStyle = '#c97e3f';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, 4);
  ctx.quadraticCurveTo(-48, -6, -44, -18 + flick);
  ctx.stroke();
  ctx.lineCap = 'butt';
  // Purr rings when Mira has just stroked it.
  if (purring) {
    ctx.strokeStyle = 'rgba(242, 205, 122, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(30, -6, 20 + ((t * 30) % 14), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
