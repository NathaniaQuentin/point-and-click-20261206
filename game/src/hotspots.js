// The Lantern Keeper — hotspots: what can be clicked, where it is, and
// whether it is showing right now. The key leaves the desk once it is taken.

import { HOTSPOTS } from './config.js';

/** The hotspots the player can reach in this state, in draw order. */
export function visibleHotspots(state) {
  return HOTSPOTS.filter((spot) => {
    if (spot.id === 'key') return !state.flags.hasKey;
    return true;
  });
}

/** The hotspot under (x, y), or null. Circles and rectangles both count. */
export function hotspotAt(x, y, state) {
  const spots = visibleHotspots(state);
  for (let i = spots.length - 1; i >= 0; i -= 1) {
    const spot = spots[i];
    if (spot.kind === 'circle') {
      const dx = x - spot.x;
      const dy = y - spot.y;
      if (dx * dx + dy * dy <= spot.r * spot.r) return spot;
    } else if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
      return spot;
    }
  }
  return null;
}

/** The label the cursor shows for a hotspot, with its lock state when shut. */
export function hotspotLabel(spot, state) {
  if (spot.id === 'cabinet' && !state.flags.cabinetOpen) return 'Locked sea-chest';
  if (spot.id === 'cabinet') return 'Open sea-chest';
  if (spot.id === 'lamp' && state.flags.lampLit) return 'The burning lamp';
  return spot.label;
}
