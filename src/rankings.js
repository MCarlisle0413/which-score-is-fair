import { damagePerDeath, healerReport, playerScore, pointsByStat } from './score.js';

// The two rankings shown for each role: the number that looks fair, and the score that replaced it.
const VIEWS = {
  healer: {
    before: { title: 'Total healing', short: 'total healing', value: (p) => p.healing, format: (v) => `${v.toFixed(1)}M` },
    after: { title: "Team's share of deaths", short: 'keeping their team alive', value: (p, army) => healerReport(p, army).teamDeathShare, format: (v) => `${Math.round(v)}%`, lowestFirst: true },
  },
  other: {
    before: { title: 'Damage per death', short: 'damage per death', value: damagePerDeath, format: (v) => `${v.toFixed(1)}M` },
    after: { title: 'My score', short: 'my score', value: (p, army, pool) => playerScore(p, army)[pool], format: (v) => v.toFixed(1) },
  },
};

const rank = (players, army, pool, { value, lowestFirst }) =>
  players
    .map((p) => ({ name: p.name, value: value(p, army, pool) }))
    .sort((a, b) => (lowestFirst ? a.value - b.value : b.value - a.value));

// `pool` is who deaths are compared with: 'army', 'side' or 'team'.
export function rankings(army, side, role, pool) {
  const view = VIEWS[role === 'healer' ? 'healer' : 'other'];
  const players = army.filter((p) => p.side === side && p.role === role);
  return ['before', 'after'].map((key) => ({ ...view[key], rows: rank(players, army, pool, view[key]) }));
}

// How much of a player's score each stat earned, as parts that add up to 1.
export function stripes(player, army) {
  if (player.role === 'healer') return [['healing', 1]];
  const points = Object.entries(pointsByStat(player, army));
  const total = points.reduce((sum, [, p]) => sum + p, 0) || 1;
  return points.map(([stat, p]) => [stat, p / total]);
}
