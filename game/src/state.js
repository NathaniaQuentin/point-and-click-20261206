// The Lantern Keeper — the game's state: what Mira carries, what she has
// done, what Bram remembers, and which screen is showing.

/** A fresh game: nothing taken, nothing opened, the lamp dark, the ship coming. */
export function createState() {
  return {
    screen: 'title', // 'title' | 'play' | 'win'
    time: 0, // seconds since this state began, drives idle motion and lightning
    startedAt: 0,
    clicks: 0,
    mira: { x: 640, targetX: 640, walking: false, face: 1, bob: 0 },
    flags: {
      hasKey: false,
      cabinetOpen: false,
      hasOil: false,
      lampLit: false,
      won: false,
      metCat: false,
      askedGears: false,
    },
    selected: null, // 'key' | 'oil' | null — the inventory item in Mira's hand
    dialogue: null, // { speaker, text } | null
    hover: null, // hotspot id under the cursor, or null
    walkAction: null, // hotspot id Mira is walking toward, or null
    winAt: 0,
    lightning: 0, // 0..1, flashes the storm window
    beamAngle: -0.5, // the lamp beam sweeps once it is lit
  };
}

/** Back to the title screen, everything forgotten, as if the storm just rolled in. */
export function resetState(state) {
  const fresh = createState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
  state.mira = fresh.mira;
  state.flags = fresh.flags;
}

/** The two things the inventory strip can hold, in the order they arrive. */
export function inventoryItems(state) {
  const items = [];
  if (state.flags.hasKey) items.push('key');
  if (state.flags.hasOil) items.push('oil');
  return items;
}

/** True once Mira has done everything the night asks of her. */
export function isComplete(state) {
  return state.flags.lampLit;
}
