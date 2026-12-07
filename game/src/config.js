// The Lantern Keeper — constants: the room, the palette, and where everything sits.
// One fixed logical canvas, 1280 by 800, scaled to the window by main.js.

export const VIEW = { width: 1280, height: 800 };

// The painted look: dusk teal outside, warm amber lamplight inside, old wood.
export const PALETTE = {
  wallTop: '#2e4a5e',
  wallBottom: '#1d3242',
  wainscot: '#4a3220',
  floorTop: '#6b4a2c',
  floorBottom: '#3d2716',
  seaDeep: '#0e2a3d',
  seaLight: '#2a6a8a',
  stormCloud: '#5a6a7a',
  brass: '#c9973f',
  brassDark: '#8a6420',
  brassLight: '#f2cd7a',
  glassDark: '#22303c',
  glassLit: '#ffe9a8',
  beam: '#ffedb0',
  cloak: '#b3372f',
  cloakDark: '#7e231f',
  skin: '#f2c9a0',
  beard: '#e8e4da',
  dialogueBg: '#101c26',
  dialogueEdge: '#c9973f',
  inventoryBg: '#16242f',
  inventoryEdge: '#5a4630',
  text: '#f4ead6',
  textDim: '#b8a98c',
};

// The dialogue box and the inventory strip sit at the bottom of the room.
export const DIALOGUE_BOX = { x: 60, y: 606, width: 1160, height: 92 };
export const INVENTORY = { x: 60, y: 710, width: 1160, height: 70 };
export const SLOT_SIZE = 58;

// Where Mira stands: feet on the floorboards, body 480 to 600.
export const MIRA = { feetY: 600, height: 128, walkSpeed: 320 };

// Hotspot shapes, in room coordinates. Circles use r, rectangles use w and h.
export const HOTSPOTS = [
  { id: 'key', label: 'Brass key', kind: 'circle', x: 300, y: 452, r: 30 },
  { id: 'cabinet', label: 'Locked sea-chest', kind: 'rect', x: 980, y: 380, w: 220, h: 180 },
  { id: 'lamp', label: 'The great lamp', kind: 'circle', x: 880, y: 300, r: 95 },
  { id: 'bram', label: 'Old Bram', kind: 'circle', x: 500, y: 430, r: 62 },
  { id: 'cat', label: 'Mackerel the cat', kind: 'circle', x: 700, y: 582, r: 32 },
  { id: 'window', label: 'Storm window', kind: 'circle', x: 330, y: 210, r: 130 },
  { id: 'gears', label: 'Brass gears', kind: 'circle', x: 1150, y: 150, r: 42 },
];

// Where Mira stops to work each hotspot.
export const WALK_TO = { key: 300, cabinet: 1060, lamp: 880, bram: 560, cat: 700, window: 330, gears: 1120 };

export const TITLE = 'The Lantern Keeper';
export const SUBTITLE = 'a point-and-click tale of one storm, one lamp, and one apprentice';
