import { LAYOUT } from '../render/layout.js';

export const BUTTONS = {
  loupe: { x: 1050, y: 640, w: 100, h: 64 },
  rewet: { x: 1164, y: 640, w: 100, h: 64 },
  next: { x: 1164, y: 640, w: 100, h: 64 },
};

export function contains(rect, x, y) {
  return x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h;
}

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * LAYOUT.W / rect.width,
    y: (event.clientY - rect.top) * LAYOUT.H / rect.height,
  };
}

export function attachPointer(canvas, onPanelClick, onOutside = () => {}) {
  function click(event) {
    const { x, y } = canvasPoint(canvas, event);
    for (const side of ['left', 'right']) {
      const panel = LAYOUT[side + 'Panel'];
      if (contains(panel, x, y)) {
        onPanelClick(x - panel.x, y - panel.y, side);
        return;
      }
    }
    onOutside(x, y);
  }
  canvas.addEventListener('click', click);
  return () => canvas.removeEventListener('click', click);
}
