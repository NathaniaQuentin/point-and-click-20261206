// The Lantern Keeper — boot and the game loop: one room, one lamp, one
// storm. Mira walks where you click, hotspots answer when she arrives,
// and the beam sweeps once the lamp burns.

import { DIALOGUE_BOX, INVENTORY, MIRA, PALETTE, TITLE, VIEW, WALK_TO } from './config.js';
import { createState, inventoryItems, resetState } from './state.js';
import { drawScene } from './scene.js';
import { drawBram, drawCat, drawMira } from './character.js';
import { drawDialogue, say } from './dialogue.js';
import { drawInventory, itemAt } from './inventory.js';
import { hotspotAt, hotspotLabel, visibleHotspots } from './hotspots.js';
import { actOnHotspot } from './puzzles.js';
import { sound } from './sound.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');

const game = {
  state: createState(),
  mouse: { x: 0, y: 0 },

  /** Begin the night: the title lifts, Bram speaks first. */
  startGame() {
    this.state.screen = 'play';
    this.state.startedAt = this.state.time;
    this.state.dialogue = {
      speaker: 'Bram',
      text: 'Storm is coming in fast, Mira, and the lamp is dark. The key is on my desk, somewhere under the books.',
    };
    sound.click();
  },

  /** Back to the title screen, the storm starting over. */
  restart() {
    resetState(this.state);
    this.state.screen = 'play';
    this.state.startedAt = this.state.time;
    this.state.dialogue = {
      speaker: 'Bram',
      text: 'Storm is coming in fast, Mira, and the lamp is dark. The key is on my desk, somewhere under the books.',
    };
    sound.click();
  },

  /** Take an inventory item in hand, or put it down again. */
  selectItem(item) {
    if (!inventoryItems(this.state).includes(item)) return;
    this.state.selected = this.state.selected === item ? null : item;
    sound.click();
  },

  /** The hotspot under the cursor, for the cursor and its label. */
  hoverAt(x, y) {
    this.mouse = { x, y };
    const state = this.state;
    if (state.screen !== 'play') {
      state.hover = null;
      canvas.style.cursor = 'default';
      return;
    }
    const spot = hotspotAt(x, y, state);
    state.hover = spot ? spot.id : null;
    canvas.style.cursor = spot || itemAt(x, y, state) ? 'pointer' : 'default';
  },

  /** A click: title starts, win restarts, dialogue dismisses, an item is
   * picked up, or Mira walks to a hotspot and works it when she arrives. */
  clickAt(x, y) {
    const state = this.state;
    state.clicks += 1;
    if (state.screen === 'title') {
      this.startGame();
      return;
    }
    if (state.screen === 'win') {
      if (x >= 540 && x <= 740 && y >= 560 && y <= 612) this.restart();
      return;
    }
    // A click on the dialogue box only dismisses it.
    const box = DIALOGUE_BOX;
    if (state.dialogue !== null && x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height) {
      state.dialogue = null;
      return;
    }
    // An inventory slot picks the item up.
    const item = itemAt(x, y, state);
    if (item !== null) {
      this.selectItem(item);
      return;
    }
    // A hotspot sends Mira walking; she works it when she arrives.
    const spot = hotspotAt(x, y, state);
    if (spot !== null) {
      const targetX = WALK_TO[spot.id];
      state.mira.targetX = targetX;
      state.mira.face = targetX >= state.mira.x ? 1 : -1;
      state.walkAction = spot.id;
      if (Math.abs(state.mira.x - targetX) < 10) {
        state.mira.walking = false;
        actOnHotspot(state, spot.id);
      } else {
        state.mira.walking = true;
        sound.click();
      }
      return;
    }
    // Empty floor: walk there, and let the room be quiet.
    state.mira.targetX = Math.max(120, Math.min(1160, x));
    state.mira.face = state.mira.targetX >= state.mira.x ? 1 : -1;
    state.mira.walking = true;
    state.walkAction = null;
    state.dialogue = null;
  },

  /** One frame of time: Mira walks, the beam sweeps, lightning comes and goes. */
  update(dt) {
    const state = this.state;
    state.time += dt;
    if (state.screen === 'title') return;
    // Lightning: a slow build, a flash, a long dark.
    const cycle = state.time % 9;
    state.lightning = cycle > 7.6 && cycle < 8.1 ? 1 - (cycle - 7.6) * 2 : 0;
    if (state.lightning > 0.9 && !state.thundered) {
      state.thundered = true;
      sound.thunder();
    }
    if (cycle < 7) state.thundered = false;
    // The beam sweeps back and forth once the lamp burns.
    if (state.flags.lampLit) state.beamAngle = Math.sin(state.time * 0.4) * 0.7;
    // Mira walks.
    const mira = state.mira;
    if (mira.walking) {
      const dx = mira.targetX - mira.x;
      const step = MIRA.walkSpeed * dt;
      if (Math.abs(dx) <= step) {
        mira.x = mira.targetX;
        mira.walking = false;
        if (state.walkAction !== null) actOnHotspot(state, state.walkAction);
      } else {
        mira.x += Math.sign(dx) * step;
      }
    }
  },

  /** Paint the room, the people, the words, and the screens over them. */
  render() {
    const state = this.state;
    ctx.clearRect(0, 0, VIEW.width, VIEW.height);
    drawScene(ctx, state);
    drawBram(ctx, state);
    drawCat(ctx, state);
    // Mira stands in the room even on the title screen, so the cover shows
    // the character the story is about.
    drawMira(ctx, state.mira.x, MIRA.feetY, state);

    // The hovered hotspot glows, and its name follows the cursor.
    if (state.hover !== null && state.screen === 'play') {
      const spot = visibleHotspots(state).find((s) => s.id === state.hover);
      if (spot) {
        ctx.save();
        ctx.strokeStyle = 'rgba(242, 205, 122, 0.9)';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        if (spot.kind === 'circle') {
          ctx.beginPath();
          ctx.arc(spot.x, spot.y, spot.r + 6, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeRect(spot.x - 6, spot.y - 6, spot.w + 12, spot.h + 12);
        }
        ctx.setLineDash([]);
        ctx.font = 'bold 15px Georgia, serif';
        const label = hotspotLabel(spot, state);
        const w = ctx.measureText(label).width + 20;
        const lx = Math.max(10, Math.min(VIEW.width - w - 10, this.mouse.x + 14));
        const ly = Math.max(10, this.mouse.y - 34);
        ctx.fillStyle = 'rgba(16, 28, 38, 0.92)';
        ctx.fillRect(lx, ly, w, 26);
        ctx.strokeStyle = PALETTE.brass;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(lx, ly, w, 26);
        ctx.fillStyle = PALETTE.brassLight;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, lx + 10, ly + 14);
        ctx.restore();
      }
    }

    if (state.screen !== 'title') {
      drawDialogue(ctx, state);
      drawInventory(ctx, state);
    }

    if (state.screen === 'title') this.renderTitle();
    if (state.screen === 'win') this.renderWin();
  },

  renderTitle() {
    const state = this.state;
    ctx.fillStyle = 'rgba(10, 18, 26, 0.62)';
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.brassLight;
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText(TITLE, VIEW.width / 2, 250);
    ctx.fillStyle = PALETTE.text;
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('a point-and-click tale of one storm, one lamp, and one apprentice', VIEW.width / 2, 292);
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Click a hotspot to walk there. Click an item in your satchel to take it in hand,', VIEW.width / 2, 350);
    ctx.fillText('then click where it belongs. Bram remembers everything you do.', VIEW.width / 2, 376);
    const pulse = 0.65 + Math.sin(state.time * 3) * 0.35;
    ctx.fillStyle = `rgba(244, 234, 214, ${pulse})`;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText('— Click to begin —', VIEW.width / 2, 440);
    ctx.textAlign = 'left';
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
  },

  renderWin() {
    const state = this.state;
    ctx.fillStyle = 'rgba(10, 18, 26, 0.55)';
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText('The light is lit!', VIEW.width / 2, 240);
    ctx.fillStyle = PALETTE.text;
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('The beam finds the little ship through the rain, and it turns for home.', VIEW.width / 2, 282);
    const seconds = Math.max(0, Math.round(state.winAt - state.startedAt));
    ctx.font = '18px Georgia, serif';
    ctx.fillText(`The night took ${seconds} seconds and ${state.clicks} clicks.`, VIEW.width / 2, 322);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(540, 560, 200, 52);
    ctx.fillStyle = '#1a1208';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('Play again (R)', VIEW.width / 2, 594);
    ctx.textAlign = 'left';
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
  },
};

// The canvas is the logical room, scaled to fit the window.
function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.style.width = `${Math.floor(VIEW.width * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.height * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

attachInput(canvas, game);

// A ?shot= name stages one frozen frame for the screenshots; otherwise play.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, game);
  game.render();
  document.title = `The Lantern Keeper — ${shot}`;
  window.__shotReady = true;
} else {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    game.update(dt);
    game.render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

window.__game = game;
