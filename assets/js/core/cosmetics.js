import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, runner, runnerDark, visor, scarf, extra = {}) => ({ id: `skin:${id}`, name, price, runner, runnerDark, visor, scarf, ...extra });

export const SKINS = [
  skin('coral', 'Coral', 0, null, null, null, null),
  skin('sky', 'Sky', 40, '#38bdf8', '#0369a1', '#0c2a3d', '#fde68a'),
  skin('violet', 'Violet', 40, '#a78bfa', '#6d28d9', '#1e1b4b', '#f9a8d4'),
  skin('mint', 'Mint', 40, '#6ee7b7', '#047857', '#022c22', '#fef9c3'),
  skin('lemon', 'Lemon', 40, '#fde047', '#ca8a04', '#422006', '#ffffff'),
  skin('ruby', 'Ruby', 40, '#e11d48', '#87112b', '#2d060e', '#fde68a'),
  skin('scarlet', 'Scarlet', 45, '#dc2626', '#841717', '#2c0808', '#f9a8d4'),
  skin('rose', 'Rose', 50, '#f472b6', '#be185d', '#500724', '#bae6fd'),
  skin('lime', 'Lime', 50, '#a3e635', '#4d7c0f', '#1a2e05', '#f0abfc'),
  skin('cherry', 'Cherry', 50, '#b91c1c', '#6f1111', '#250606', '#fef9c3'),
  skin('maroon', 'Maroon', 55, '#7f1d1d', '#4c1111', '#190606', '#bae6fd'),
  skin('crimson', 'Crimson', 60, '#ef4444', '#991b1b', '#2a0a0a', '#fde68a'),
  skin('aqua', 'Aqua', 60, '#2dd4bf', '#0f766e', '#042f2e', '#fef08a'),
  skin('wine', 'Wine', 60, '#9f1239', '#5f0b22', '#20040b', '#ffffff'),
  skin('raspberry', 'Raspberry', 65, '#db2777', '#831747', '#2c0818', '#fed7aa'),
  skin('berry', 'Berry', 70, '#be185d', '#720e38', '#260513', '#fde68a'),
  skin('cocoa', 'Cocoa', 80, '#a16207', '#451a03', '#1c0f03', '#fdba74'),
  skin('flamingo', 'Flamingo', 80, '#fb7185', '#974450', '#32171b', '#f9a8d4'),
  skin('blush', 'Blush', 90, '#f9a8d4', '#95657f', '#32222a', '#fef9c3'),
  skin('graphite', 'Graphite', 100, '#475569', '#1e293b', '#fb923c', '#fb923c'),
  skin('midnight', 'Midnight', 100, '#1e3a8a', '#172554', '#93c5fd', '#93c5fd'),
  skin('snow', 'Snow', 100, '#f1f5f9', '#94a3b8', '#1e293b', '#38bdf8'),
  skin('salmon', 'Salmon', 100, '#f87171', '#954444', '#321717', '#bae6fd'),
  skin('tangerine', 'Tangerine', 110, '#f97316', '#95450d', '#321704', '#ffffff'),
  skin('ice', 'Ice', 120, '#bae6fd', '#38bdf8', '#0c4a6e', '#ffffff'),
  skin('rust', 'Rust', 120, '#c2410c', '#742707', '#270d02', '#fed7aa'),
  skin('copper', 'Copper', 130, '#b45309', '#6c3205', '#241102', '#fde68a'),
  skin('amber', 'Amber', 145, '#f59e0b', '#935f07', '#312002', '#f9a8d4'),
  skin('galaxy', 'Galaxy', 150, '#6366f1', '#312e81', '#e0e7ff', '#c4b5fd'),
  skin('obsidian', 'Obsidian', 150, '#1f2937', '#0b1020', '#f472b6', '#f472b6'),
  skin('honey', 'Honey', 160, '#d97706', '#824704', '#2b1801', '#fef9c3'),
  skin('sunflower', 'Sunflower', 175, '#eab308', '#8c6b05', '#2f2402', '#bae6fd'),
  skin('butter', 'Butter', 195, '#fde68a', '#988a53', '#332e1c', '#ffffff'),
  skin('saffron', 'Saffron', 215, '#fbbf24', '#977316', '#322607', '#fed7aa'),
  skin('olive', 'Olive', 240, '#65a30d', '#3d6208', '#142103', '#fde68a'),
  skin('gold', 'Gold', 250, '#facc15', '#a16207', '#422006', '#ffffff'),
  skin('chartreuse', 'Chartreuse', 265, '#a3e635', '#628a20', '#212e0b', '#f9a8d4'),
  skin('apple', 'Apple', 290, '#84cc16', '#4f7a0d', '#1a2904', '#fef9c3'),
  skin('fern', 'Fern', 320, '#16a34a', '#0d622c', '#04210f', '#bae6fd'),
  skin('prism', 'Prism', 400, '#a78bfa', '#6d28d9', '#1e1b4b', '#ffffff', { rainbow: true })
];

export const HATS = [
  { id: 'hat:none', name: 'None', price: 0 },
  { id: 'hat:beanie', name: 'Beanie', price: 40 },
  { id: 'hat:cap', name: 'Cap', price: 40 },
  { id: 'hat:bow', name: 'Bow', price: 40 },
  { id: 'hat:flower', name: 'Flower', price: 50 },
  { id: 'hat:party', name: 'Party', price: 60 },
  { id: 'hat:catears', name: 'Cat ears', price: 60 },
  { id: 'hat:bunny', name: 'Bunny ears', price: 70 },
  { id: 'hat:antennae', name: 'Antennae', price: 70 },
  { id: 'hat:headphones', name: 'Headphones', price: 90 },
  { id: 'hat:propeller', name: 'Propeller', price: 90 },
  { id: 'hat:chef', name: 'Chef', price: 100 },
  { id: 'hat:santa', name: 'Santa', price: 120 },
  { id: 'hat:halo', name: 'Halo', price: 150 },
  { id: 'hat:tophat', name: 'Top hat', price: 150 },
  { id: 'hat:cowboy', name: 'Cowboy', price: 160 },
  { id: 'hat:wizard', name: 'Wizard', price: 200 },
  { id: 'hat:crown', name: 'Crown', price: 300 }
];

const pillar = (id, name, price, hazard, hazardDark, hazardLight) => ({ id: `pillar:${id}`, name, price, hazard, hazardDark, hazardLight });

export const PILLARS = [
  pillar('dusk', 'Dusk', 0, null, null, null),
  pillar('teal', 'Teal', 30, '#14b8a6', '#0f766e', '#99f6e4'),
  pillar('rose', 'Rose', 30, '#f43f5e', '#be123c', '#fda4af'),
  pillar('copper', 'Copper', 30, '#b45309', '#6c3205', '#ecd4c2'),
  pillar('amber', 'Amber', 35, '#f59e0b', '#935f07', '#fce7c2'),
  pillar('honey', 'Honey', 35, '#d97706', '#824704', '#f6ddc1'),
  pillar('sky', 'Sky', 40, '#38bdf8', '#0369a1', '#bae6fd'),
  pillar('lime', 'Lime', 40, '#84cc16', '#4d7c0f', '#d9f99d'),
  pillar('sunflower', 'Sunflower', 40, '#eab308', '#8c6b05', '#faecc1'),
  pillar('butter', 'Butter', 45, '#fde68a', '#988a53', '#fef9e2'),
  pillar('saffron', 'Saffron', 50, '#fbbf24', '#977316', '#feefc8'),
  pillar('olive', 'Olive', 55, '#65a30d', '#3d6208', '#d8e8c2'),
  pillar('gold', 'Gold', 60, '#facc15', '#a16207', '#fef08a'),
  pillar('slate', 'Slate', 60, '#64748b', '#334155', '#cbd5e1'),
  pillar('chartreuse', 'Chartreuse', 60, '#a3e635', '#628a20', '#e8f9cc'),
  pillar('apple', 'Apple', 65, '#84cc16', '#4f7a0d', '#e0f2c5'),
  pillar('fern', 'Fern', 75, '#16a34a', '#0d622c', '#c5e8d2'),
  pillar('candy', 'Candy', 80, '#f472b6', '#be185d', '#fbcfe8'),
  pillar('midnight', 'Midnight', 80, '#1e3a8a', '#172554', '#93c5fd'),
  pillar('emerald', 'Emerald', 80, '#10b981', '#0a6f4d', '#c3eee0'),
  pillar('jade', 'Jade', 90, '#059669', '#035a3f', '#c0e5da'),
  pillar('bone', 'Bone', 100, '#e7e5e4', '#a8a29e', '#ffffff'),
  pillar('pine', 'Pine', 100, '#166534', '#0d3d1f', '#c5d8cc'),
  pillar('moss', 'Moss', 110, '#4d7c0f', '#2e4a09', '#d2dec3'),
  pillar('seafoam', 'Seafoam', 120, '#5eead4', '#388c7f', '#d7faf4'),
  pillar('lagoon', 'Lagoon', 135, '#14b8a6', '#0c6e64', '#c4ede9'),
  pillar('turquoise', 'Turquoise', 150, '#06b6d4', '#046d7f', '#c1edf4'),
  pillar('glacier', 'Glacier', 165, '#67e8f9', '#3e8b95', '#d9f9fe'),
  pillar('cerulean', 'Cerulean', 180, '#0ea5e9', '#08638c', '#c3e8fa'),
  pillar('azure', 'Azure', 200, '#0284c7', '#014f77', '#c0e0f1'),
  pillar('cobalt', 'Cobalt', 220, '#1d4ed8', '#112f82', '#c6d3f5'),
  pillar('sapphire', 'Sapphire', 245, '#1e40af', '#122669', '#c7cfeb'),
  pillar('royal', 'Royal', 270, '#2563eb', '#163b8d', '#c8d8fa'),
  pillar('cornflower', 'Cornflower', 300, '#60a5fa', '#3a6396', '#d7e8fe')
];

export const ITEMS = [...SKINS, ...HATS, ...PILLARS, ...WORLDS];

const priceFor = base => Math.max(100, Math.round((base * base) / 200) * 5);

for (const item of ITEMS) if (item.price > 0) item.price = priceFor(item.price);

export const GIFT_GROUPS = [
  ['Colours', SKINS],
  ['Hats', HATS],
  ['Pillars', PILLARS],
  ['Worlds', WORLDS]
];

export const KINDS = ['skin', 'hat', 'pillar', 'world'];

export const DEFAULT_EQUIPPED = { skin: 'skin:coral', hat: 'hat:none', pillar: 'pillar:dusk', world: 'world:sunset' };

export const DEFAULT_OWNED = Object.values(DEFAULT_EQUIPPED);

const ALL = [...SKINS, ...HATS, ...PILLARS, ...WORLDS];
const BY_ID = new Map(ALL.map(item => [item.id, item]));

export const findItem = id => (typeof id === 'string' ? BY_ID.get(id) || null : null);

export const kindOf = id => (typeof id === 'string' ? id.split(':')[0] : '');

export function resolveLook(equipped) {
  const pick = kind => findItem(equipped[kind]) || findItem(DEFAULT_EQUIPPED[kind]);
  return { skin: pick('skin'), hat: pick('hat').id, pillar: pick('pillar'), world: pick('world') };
}

export function paletteFor(base, look, time = 0) {
  const palette = { ...base };
  const s = look.skin;
  if (s.rainbow) {
    const hue = (time * 70) % 360;
    palette.runner = `hsl(${hue}, 85%, 62%)`;
    palette.runnerDark = `hsl(${(hue + 20) % 360}, 70%, 40%)`;
    palette.scarf = '#ffffff';
  } else if (s.runner) {
    palette.runner = s.runner;
    palette.runnerDark = s.runnerDark;
    palette.visor = s.visor;
    palette.scarf = s.scarf;
  }
  const p = look.pillar;
  if (p.hazard) {
    palette.hazard = p.hazard;
    palette.hazardDark = p.hazardDark;
    palette.hazardLight = p.hazardLight;
  }
  return palette;
}