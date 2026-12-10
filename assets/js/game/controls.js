export const ACTIONS = [
  { id: 'flap', label: 'Flap', hint: 'Flap, start a run and restart' },
  { id: 'pause', label: 'Pause', hint: 'Pause or resume' }
];

export const TOUCH_SCHEMES = {};
export const DEFAULT_TOUCH = {};
export const TOUCH_ROWS = [];
export const TOUCH_NOTE = '';

export const DEFAULT_KEYS = {
  flap: ['Space', 'ArrowUp', 'KeyW'],
  pause: ['KeyP', 'Escape', '']
};

export const DEFAULT_PAD = {
  flap: [0, 12],
  pause: [9, -1]
};

const DEADZONE = 0.55;

export function stickActions(p) {
  return (p.axes[1] || 0) < -DEADZONE ? ['flap'] : [];
}

export const PAD_NOTE = 'Pushing the left stick up also flaps. In menus the D-pad moves, A selects and B goes back.';