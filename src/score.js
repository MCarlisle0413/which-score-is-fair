// Scoring rules by Michael Carlisle. The reasons are in DECISIONS.md.

// How much each stat counts toward a score. Every set adds up to 100.
export const WEIGHTS = {
  offense: { siege: 40, damage: 30, kills: 20, assists: 10 },
  defense: { damage: 55, kills: 30, assists: 15 },
  tank: { assists: 50, damage: 35, taken: 15 },
};

export const DEATH_RULE = { strength: 0.2, lowest: 0.7, highest: 1.2 };

export const MIN_MATCHES = 5;

const total = (players, stat) => players.reduce((sum, p) => sum + p[stat], 0);
const share = (part, whole) => (whole === 0 ? 0 : part / whole);
const isRanked = (player) => player.matches >= MIN_MATCHES;
const sideOf = (player, army) => army.filter((p) => p.side === player.side && isRanked(p));
const teamOf = (player, army) => sideOf(player, army).filter((p) => p.team === player.team);

// Tanks use the same weights on both sides. Damage dealers don't.
export const weightsFor = (player) => WEIGHTS[player.role === 'tank' ? 'tank' : player.side];

// The score that looks fair. Zero deaths counts as one, so it never divides by zero.
export function damagePerDeath(player) {
  return player.damage / Math.max(1, player.deaths);
}

// 1 at the average, higher below it and lower above it, within limits.
export function limitedAdjustment(count, average) {
  if (average === 0) return 1;
  const { strength, lowest, highest } = DEATH_RULE;
  return Math.min(highest, Math.max(lowest, 1 - strength * ((count - average) / average)));
}

// Compares a player's deaths with the average for the same role in `group`.
// Fewer deaths than average raises the score, more lowers it, within limits.
export function deathMultiplier(player, group) {
  const peers = group.filter((p) => p.role === player.role && isRanked(p));
  return limitedAdjustment(player.deaths, share(total(peers, 'deaths'), peers.length));
}

// Points each stat earns before deaths are counted: its weight times the player's share of their side's total.
// Damage taken is the one stat where a smaller share is better.
export function pointsByStat(player, army) {
  const side = sideOf(player, army);
  return Object.fromEntries(Object.entries(weightsFor(player)).map(([stat, weight]) => {
    const part = share(player[stat], total(side, stat));
    return [stat, weight * (stat === 'taken' ? 1 - part : part)];
  }));
}

export const basePoints = (player, army) =>
  Object.values(pointsByStat(player, army)).reduce((a, b) => a + b, 0);

// The formula runs three times for a tank or damage dealer, each time against a different pool of players:
// the whole army, their side, and their team of five. The three scores stay separate.
// Returns null for a player who hasn't played enough matches to be ranked.
export function playerScore(player, army) {
  if (player.role === 'healer') throw new Error('Healers are rated by healerReport');
  if (!isRanked(player)) return null;

  const base = basePoints(player, army);
  return {
    army: base * deathMultiplier(player, army),
    side: base * deathMultiplier(player, sideOf(player, army)),
    team: base * deathMultiplier(player, teamOf(player, army)),
  };
}

// Healers are ranked by how much of their side's deaths came from their own team. Lower is better.
// The two heal rates compare healing with the damage taken. They stop at 150%.
export function healerReport(player, army) {
  if (!isRanked(player)) return null;
  const side = sideOf(player, army);
  const team = teamOf(player, army);
  const healRate = (group) => 100 * Math.min(1.5, share(player.healing, total(group, 'taken')));
  return {
    teamDeathShare: 100 * share(total(team, 'deaths'), total(side, 'deaths')),
    teamHealRate: healRate(team),
    sideHealRate: healRate(side),
  };
}
