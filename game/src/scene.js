// The Lantern Keeper — the painted room: dusk wall, floorboards, the storm
// window, the great lamp, the desk, the sea-chest, and Bram's armchair.
// Everything is drawn with canvas shapes and gradients, no image files.

import { PALETTE, VIEW } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** The room's shell: teal plaster above, dark wainscot, warm floorboards. */
function drawRoom(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 480);
  wall.addColorStop(0, PALETTE.wallTop);
  wall.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW.width, 480);

  // A faded chart of the coast, pinned to the wall.
  ctx.save();
  ctx.translate(640, 90);
  ctx.rotate(-0.02);
  ctx.fillStyle = '#d8c9a3';
  ctx.fillRect(-70, -52, 140, 104);
  ctx.strokeStyle = '#8a7a58';
  ctx.lineWidth = 3;
  ctx.strokeRect(-70, -52, 140, 104);
  ctx.strokeStyle = '#4a6a8a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-58, 30);
  ctx.quadraticCurveTo(-20, -10, 20, 8);
  ctx.quadraticCurveTo(45, 18, 58, -20);
  ctx.stroke();
  ctx.fillStyle = '#b3372f';
  ctx.beginPath();
  ctx.arc(28, 4, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2c1c';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('the rocks', 0, 42);
  ctx.restore();

  // Wainscot rail.
  ctx.fillStyle = PALETTE.wainscot;
  ctx.fillRect(0, 462, VIEW.width, 18);

  // Floorboards.
  const floor = ctx.createLinearGradient(0, 480, 0, VIEW.height);
  floor.addColorStop(0, PALETTE.floorTop);
  floor.addColorStop(1, PALETTE.floorBottom);
  ctx.fillStyle = floor;
  ctx.fillRect(0, 480, VIEW.width, VIEW.height - 480);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 510; y < VIEW.height; y += 42) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW.width, y);
    ctx.stroke();
  }

  // A braided rug under the cat.
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.ellipse(700, 596, 120, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(700, 596, 96, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
}

/** The round storm window: a black sea, a little ship, lightning when it flashes. */
function drawWindow(ctx, state) {
  const cx = 330;
  const cy = 210;
  const r = 130;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const sky = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  sky.addColorStop(0, '#3d5568');
  sky.addColorStop(0.55, '#22384a');
  sky.addColorStop(1, '#0e2a3d');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Lightning flash washes the whole pane pale.
  if (state.lightning > 0.05) {
    ctx.fillStyle = `rgba(230, 240, 255, ${state.lightning * 0.55})`;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }

  // Clouds.
  ctx.fillStyle = PALETTE.stormCloud;
  for (const [ox, oy, w] of [[-90, -70, 90], [10, -90, 110], [60, -55, 80]]) {
    ctx.beginPath();
    ctx.ellipse(cx + ox, cy + oy, w, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // The sea, rolling.
  const sea = ctx.createLinearGradient(0, cy + 10, 0, cy + r);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 20);
  for (let x = -r; x <= r; x += 16) {
    ctx.lineTo(cx + x, cy + 22 + Math.sin(x * 0.06 + state.time * 1.4) * 6);
  }
  ctx.lineTo(cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r);
  ctx.closePath();
  ctx.fill();

  // The little ship, riding the swell toward the rocks.
  const shipX = cx - 20 + Math.sin(state.time * 0.5) * 8;
  const shipY = cy + 52 + Math.sin(state.time * 1.4) * 4;
  ctx.fillStyle = '#2c1e12';
  ctx.beginPath();
  ctx.moveTo(shipX - 34, shipY);
  ctx.lineTo(shipX + 34, shipY);
  ctx.lineTo(shipX + 24, shipY + 14);
  ctx.lineTo(shipX - 24, shipY + 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c1e12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(shipX, shipY);
  ctx.lineTo(shipX, shipY - 34);
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(shipX, shipY - 34);
  ctx.lineTo(shipX + 22, shipY - 12);
  ctx.lineTo(shipX, shipY - 12);
  ctx.closePath();
  ctx.fill();
  // Its own small lamp, still lit, still hoping.
  ctx.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#ffd27a';
  ctx.beginPath();
  ctx.arc(shipX, shipY - 38, 3, 0, Math.PI * 2);
  ctx.fill();

  // Rain streaks.
  ctx.strokeStyle = 'rgba(200, 220, 240, 0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 14; i += 1) {
    const rx = cx - r + ((i * 37 + state.time * 90) % (r * 2));
    const ry = cy - r + ((i * 53) % (r * 2));
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  ctx.restore();

  // Brass ring and crossbars.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

/** The great Fresnel lamp: dark glass until it is lit, then a sweeping beam. */
function drawLamp(ctx, state) {
  const cx = 880;
  const cy = 300;
  const lit = state.flags.lampLit;

  // The beam, sweeping the storm once the lamp burns.
  if (lit) {
    const angle = state.beamAngle;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 560, 0);
    beam.addColorStop(0, 'rgba(255, 237, 176, 0.55)');
    beam.addColorStop(1, 'rgba(255, 237, 176, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(560, -90);
    ctx.lineTo(560, 90);
    ctx.lineTo(0, 26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Brass pedestal and housing.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(cx - 26, cy + 96, 52, 84);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(cx - 34, cy + 88, 68, 14);
  ctx.fillRect(cx - 30, cy - 108, 60, 16);

  // The glass: cold and dark, or warm and burning.
  const glass = ctx.createRadialGradient(cx - 20, cy - 30, 10, cx, cy, 95);
  if (lit) {
    glass.addColorStop(0, '#fff6cf');
    glass.addColorStop(0.5, PALETTE.glassLit);
    glass.addColorStop(1, '#e8a83c');
    ctx.save();
    ctx.shadowColor = '#ffdf80';
    ctx.shadowBlur = 60;
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.arc(cx, cy, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    glass.addColorStop(0, '#3a4a58');
    glass.addColorStop(1, PALETTE.glassDark);
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.arc(cx, cy, 92, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fresnel rings.
  ctx.strokeStyle = lit ? 'rgba(138, 100, 32, 0.7)' : 'rgba(180, 200, 220, 0.25)';
  ctx.lineWidth = 3;
  for (const rr of [30, 55, 78]) {
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.stroke();
  }
  // The wick, a bright heart when lit.
  if (lit) {
    ctx.fillStyle = '#fffbe8';
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#0c141b';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brass cage bars.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + 0.26;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92);
    ctx.lineTo(cx + Math.cos(a) * 104, cy + Math.sin(a) * 104);
    ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 96, 0, Math.PI * 2);
  ctx.stroke();

  // Warm pool of light on the floor when it burns.
  if (lit) {
    const pool = ctx.createRadialGradient(cx, 560, 10, cx, 560, 260);
    pool.addColorStop(0, 'rgba(255, 220, 130, 0.28)');
    pool.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(cx, 560, 260, 46, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The desk with its books, a candle, and the brass key while it waits. */
function drawDesk(ctx, state) {
  // Desk body.
  ctx.fillStyle = '#5a3a1e';
  ctx.fillRect(60, 470, 360, 18);
  ctx.fillStyle = '#4a2e16';
  ctx.fillRect(76, 488, 14, 72);
  ctx.fillRect(390, 488, 14, 72);
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(60, 470, 360, 6);

  // Books, leaning.
  ctx.fillStyle = '#7e2f26';
  ctx.fillRect(120, 428, 26, 42);
  ctx.fillStyle = '#2f4a5e';
  ctx.save();
  ctx.translate(152, 470);
  ctx.rotate(-0.18);
  ctx.fillRect(0, -40, 24, 40);
  ctx.restore();
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(196, 446, 60, 24);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(200, 450, 52, 16);

  // A candle, burning low.
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(240, 436, 10, 34);
  const flame = 4 + Math.sin(state.time * 9) * 1.2;
  ctx.fillStyle = '#ffcf5e';
  ctx.beginPath();
  ctx.ellipse(245, 430, flame, flame * 1.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.shadowColor = '#ffcf5e';
  ctx.shadowBlur = 24;
  ctx.fillStyle = 'rgba(255, 207, 94, 0.35)';
  ctx.beginPath();
  ctx.arc(245, 432, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The brass key, glinting while it waits to be taken.
  if (!state.flags.hasKey) {
    const glint = 0.6 + Math.sin(state.time * 3) * 0.4;
    ctx.save();
    ctx.translate(300, 452);
    ctx.rotate(-0.5);
    ctx.strokeStyle = PALETTE.brassLight;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-14, 0, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(22, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 8);
    ctx.moveTo(20, 0);
    ctx.lineTo(20, 8);
    ctx.stroke();
    ctx.fillStyle = `rgba(255, 240, 180, ${glint})`;
    ctx.beginPath();
    ctx.arc(-14, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/** The sea-chest: padlocked shut, then open with its oil can showing. */
function drawCabinet(ctx, state) {
  const open = state.flags.cabinetOpen;
  ctx.fillStyle = '#3d5a4a';
  roundRect(ctx, 980, 380, 220, 180, 12);
  ctx.fill();
  ctx.strokeStyle = '#2a4034';
  ctx.lineWidth = 4;
  roundRect(ctx, 980, 380, 220, 180, 12);
  ctx.stroke();
  // Iron bands.
  ctx.fillStyle = '#2c2c30';
  ctx.fillRect(1000, 380, 14, 180);
  ctx.fillRect(1166, 380, 14, 180);
  // Lid line, and the lid swung back once it is open: a panel leaning
  // against the wall behind the chest, straw showing at its edge.
  ctx.fillStyle = '#33503f';
  if (open) {
    ctx.beginPath();
    ctx.moveTo(992, 382);
    ctx.lineTo(1188, 382);
    ctx.lineTo(1160, 322);
    ctx.lineTo(1020, 322);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2a4034';
    ctx.lineWidth = 3;
    ctx.stroke();
  } else {
    ctx.fillRect(980, 380, 220, 14);
  }
  if (open) {
    // Inside: straw, and the oil can.
    ctx.fillStyle = '#241a10';
    ctx.fillRect(996, 396, 188, 40);
    ctx.fillStyle = '#c9a86a';
    for (let i = 0; i < 8; i += 1) {
      ctx.fillRect(1000 + i * 22, 402 + (i % 2) * 6, 16, 3);
    }
    if (!state.flags.hasOil) {
      ctx.fillStyle = PALETTE.brass;
      roundRect(ctx, 1062, 404, 56, 44, 8);
      ctx.fill();
      ctx.fillStyle = PALETTE.brassDark;
      ctx.fillRect(1090, 392, 10, 14);
      ctx.beginPath();
      ctx.moveTo(1100, 394);
      ctx.lineTo(1122, 410);
      ctx.lineTo(1100, 412);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    // The padlock.
    ctx.fillStyle = PALETTE.brass;
    roundRect(ctx, 1072, 452, 36, 30, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(1090, 452, 11, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#1a1208';
    ctx.beginPath();
    ctx.arc(1090, 466, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Bram's armchair, the gears on the wall, and the room's warm candle glow. */
function drawFurniture(ctx, state) {
  // Brass gears, turning slowly.
  ctx.save();
  ctx.translate(1150, 150);
  ctx.rotate(state.time * 0.15);
  ctx.fillStyle = PALETTE.brassDark;
  for (let i = 0; i < 8; i += 1) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-6, -46, 12, 16);
  }
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Armchair.
  ctx.fillStyle = '#5e2f24';
  roundRect(ctx, 440, 440, 130, 120, 18);
  ctx.fill();
  ctx.fillStyle = '#6e382b';
  roundRect(ctx, 452, 400, 106, 70, 16);
  ctx.fill();
  ctx.fillStyle = '#7a4030';
  roundRect(ctx, 428, 470, 26, 60, 10);
  ctx.fill();
  roundRect(ctx, 544, 470, 26, 60, 10);
  ctx.fill();
}

/** The whole room, in paint order: shell, window, lamp, furniture, desk, chest. */
export function drawScene(ctx, state) {
  drawRoom(ctx);
  drawWindow(ctx, state);
  drawFurniture(ctx, state);
  drawDesk(ctx, state);
  drawCabinet(ctx, state);
  drawLamp(ctx, state);
}
