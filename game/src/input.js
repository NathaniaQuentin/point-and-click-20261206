// The Lantern Keeper — mouse and keyboard: hover names a hotspot, a click
// walks Mira to it, keys pick inventory items and dismiss dialogue.

import { VIEW } from './config.js';
import { sound } from './sound.js';

/** Convert a pointer event to logical canvas coordinates. */
function toGame(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = VIEW.width / rect.width;
  const scaleY = VIEW.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

/**
 * Wire the canvas and the keyboard to `game`:
 * - mousemove sets game.state.hover and the cursor,
 * - click calls game.clickAt(x, y),
 * - Escape dismisses dialogue, R restarts, 1/2 pick inventory items,
 * - Enter (or Space) starts from the title screen and restarts after a win.
 */
export function attachInput(canvas, game) {
  canvas.addEventListener('mousemove', (event) => {
    const point = toGame(canvas, event);
    game.hoverAt(point.x, point.y);
  });
  canvas.addEventListener('mouseleave', () => {
    game.state.hover = null;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('click', (event) => {
    sound.unlock();
    const point = toGame(canvas, event);
    game.clickAt(point.x, point.y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      game.state.dialogue = null;
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      if (game.state.screen === 'title') game.startGame();
      else if (game.state.screen === 'win') game.restart();
      return;
    }
    if (event.key === 'r' || event.key === 'R') {
      if (game.state.screen !== 'title') game.restart();
      return;
    }
    if (event.key === '1') game.selectItem('key');
    if (event.key === '2') game.selectItem('oil');
  });
}
