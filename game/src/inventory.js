// The Lantern Keeper — the inventory strip: two slots at the bottom of the
// room, holding the brass key and the oil can. Click an item to take it in
// hand, click it again (or another) to put it down.

import { INVENTORY, PALETTE, SLOT_SIZE } from './config.js';
import { inventoryItems } from './state.js';

/** The slot rectangles, left to right, in strip order. */
export function slotRects() {
  const rects = [];
  for (let i = 0; i < 2; i += 1) {
    rects.push({
      x: INVENTORY.x + 120 + i * (SLOT_SIZE + 12),
      y: INVENTORY.y + 6,
      w: SLOT_SIZE,
      h: SLOT_SIZE,
    });
  }
  return rects;
}

/** The item in the slot under (x, y), or null. */
export function itemAt(x, y, state) {
  const items = inventoryItems(state);
  const rects = slotRects();
  for (let i = 0; i < items.length; i += 1) {
    const r = rects[i];
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return items[i];
  }
  return null;
}

/** The little brass key, drawn small enough for a slot. */
export function drawKeyIcon(ctx, cx, cy, size) {
  const s = size / 40;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.5);
  ctx.strokeStyle = PALETTE.brassLight;
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.arc(-10 * s, 0, 7 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-3 * s, 0);
  ctx.lineTo(16 * s, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(10 * s, 0);
  ctx.lineTo(10 * s, 6 * s);
  ctx.moveTo(15 * s, 0);
  ctx.lineTo(15 * s, 6 * s);
  ctx.stroke();
  ctx.restore();
}

/** The oil can: a brass body, a handle, a long spout. */
export function drawOilIcon(ctx, cx, cy, size) {
  const s = size / 40;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.roundRect(-14 * s, -8 * s, 28 * s, 22 * s, 5 * s);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(-2 * s, -16 * s, 8 * s, 9 * s);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(14 * s, -4 * s);
  ctx.lineTo(22 * s, -14 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-16 * s, -2 * s, 7 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassLight;
  ctx.beginPath();
  ctx.arc(-6 * s, 0, 3 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** The strip: a label, two slots, the items inside, the one in hand lit up. */
export function drawInventory(ctx, state) {
  ctx.fillStyle = PALETTE.inventoryBg;
  ctx.fillRect(INVENTORY.x, INVENTORY.y, INVENTORY.width, INVENTORY.height);
  ctx.strokeStyle = PALETTE.inventoryEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(INVENTORY.x, INVENTORY.y, INVENTORY.width, INVENTORY.height);

  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATCHEL', INVENTORY.x + 18, INVENTORY.y + INVENTORY.height / 2);

  const items = inventoryItems(state);
  const rects = slotRects();
  for (let i = 0; i < 2; i += 1) {
    const r = rects[i];
    ctx.fillStyle = i < items.length ? '#22303c' : '#101c26';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = state.selected === items[i] ? PALETTE.brassLight : PALETTE.inventoryEdge;
    ctx.lineWidth = state.selected === items[i] ? 3 : 1.5;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    if (i < items.length) {
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h / 2;
      if (items[i] === 'key') drawKeyIcon(ctx, cx, cy, 36);
      else drawOilIcon(ctx, cx, cy, 36);
    }
  }

  // A hint line on the right of the strip.
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selected === 'key'
    ? 'Brass key in hand — it should fit the sea-chest.'
    : state.selected === 'oil'
      ? 'Oil can in hand — the lamp is waiting.'
      : 'Click an item to take it in hand, then click where it belongs.';
  ctx.fillText(hint, INVENTORY.x + INVENTORY.width - 18, INVENTORY.y + INVENTORY.height / 2);
  ctx.textAlign = 'left';
}
