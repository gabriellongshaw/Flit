export const MIN_GAP = { flap: 0.05, point: 0.04 };

export function createEffects({ blip, bus, now }) {
  return {
    flap: () => blip(bus(), { from: 300, to: 640, dur: 0.12, vol: 0.2 }),
    point: () => {
      blip(bus(), { from: 988, dur: 0.07, vol: 0.14 });
      blip(bus(), { from: 1319, dur: 0.18, vol: 0.14, t: now() + 0.06 });
    }
  };
}