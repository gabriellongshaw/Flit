export const SUM_STATS = ['coins', 'runs', 'flaps'];
export const MAX_STATS = ['score'];
export const CAP = 10000000;

export const DAILY_COUNT = 4;
export const WEEKLY_COUNT = 3;
export const coinsFor = score => score * 2;

export const DAILY_REWARDS = [25, 45, 75, 110];

export const DAILY_POOL = [
  { key: 'coins', stat: 'coins', text: n => `Pass ${n} pillars`, tiers: [15, 30, 55, 85] },
  { key: 'score', stat: 'score', text: n => `Score ${n} in one run`, tiers: [5, 10, 18, 28] },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, tiers: [3, 5, 8, 12] },
  { key: 'flaps', stat: 'flaps', text: n => `Flap ${n} times`, tiers: [60, 120, 220, 340] }
];

export const WEEKLY_POOL = [
  { key: 'coins', stat: 'coins', text: n => `Pass ${n} pillars`, target: 250, reward: 70 },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, target: 30, reward: 60 },
  { key: 'flaps', stat: 'flaps', text: n => `Flap ${n} times`, target: 1500, reward: 60 },
  { key: 'score', stat: 'score', text: n => `Score ${n} in one run`, target: 40, reward: 100 }
];

export const runStats = run => ({
  sum: { coins: run.score, runs: 1, flaps: run.flaps },
  max: { score: run.score }
});