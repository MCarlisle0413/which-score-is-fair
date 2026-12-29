import test from 'node:test';
import assert from 'node:assert/strict';
import { MATCH, playItSafe } from '../src/match.js';
import { WEIGHTS, basePoints, damagePerDeath, deathMultiplier, healerReport, playerScore } from '../src/score.js';
import { rankings } from '../src/rankings.js';
import { fairTicketScore, SUPPORT_TEAM } from '../src/support.js';

const find = (name) => MATCH.find((p) => p.name === name);
const dealers = (side) => MATCH.filter((p) => p.role === 'damage' && p.side === side);
const first = (players, score) => [...players].sort((a, b) => score(b) - score(a))[0].name;
const sideScore = (p) => playerScore(p, MATCH).side;
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test('every set of weights adds up to 100', () => {
  for (const set of Object.values(WEIGHTS)) {
    assert.equal(Object.values(set).reduce((a, b) => a + b), 100);
  }
});

test('two players with the same role, side, team and stats get the same score', () => {
  const twin = { ...find('Cedar'), name: 'Twin' };
  const army = [...MATCH, twin];
  assert.deepEqual(playerScore(twin, army), playerScore(find('Cedar'), army));
});

test('damage per death puts Juniper first, the new score puts Cedar first', () => {
  assert.equal(first(dealers('defense'), damagePerDeath), 'Juniper');
  assert.equal(first(dealers('defense'), sideScore), 'Cedar');
});

test('on offense, big damage without siege does not beat doing the job', () => {
  assert.equal(first(dealers('offense'), (p) => p.damage), 'Hazel');
  assert.ok(sideScore(find('Birch')) > sideScore(find('Hazel')));
});

test('a player with fewer than five matches is not ranked and changes nobody else', () => {
  const rookie = { ...find('Elm'), name: 'Rookie', matches: 4, deaths: 0 };
  const army = [...MATCH, rookie];
  assert.equal(playerScore(rookie, army), null);
  for (const p of [...dealers('offense'), ...dealers('defense')]) {
    assert.deepEqual(playerScore(p, army), playerScore(p, MATCH));
  }
  assert.ok(playerScore({ ...rookie, matches: 5 }, army));
});

test('zero deaths never causes an error', () => {
  const army = MATCH.map((p) => ({ ...p, deaths: 0 }));
  for (const p of army.filter((q) => q.role === 'damage')) {
    assert.equal(damagePerDeath(p), p.damage);
    assert.equal(deathMultiplier(p, army), 1);
    assert.ok(Number.isFinite(playerScore(p, army).side));
  }
});

test('the death rule stays between 0.7 and 1.2', () => {
  const side = dealers('defense');
  close(deathMultiplier({ ...side[0], deaths: 0 }, side), 1.2);
  close(deathMultiplier({ ...side[0], deaths: 100 }, side), 0.7);
});

test('the three scores differ only in who deaths are compared with', () => {
  const iris = find('Iris');
  const s = playerScore(iris, MATCH);
  assert.deepEqual(Object.keys(s), ['army', 'side', 'team']);
  const defense = MATCH.filter((p) => p.side === 'defense');
  const pools = { army: MATCH, side: defense, team: defense.filter((p) => p.team === iris.team) };
  for (const [name, pool] of Object.entries(pools)) close(s[name], basePoints(iris, MATCH) * deathMultiplier(iris, pool));
});

test('playing it safe does not move Elm up on any of the three scores', () => {
  const army = MATCH.map((p) => (p.name === 'Elm' ? playItSafe(p) : p));
  for (const pool of ['army', 'side', 'team']) {
    const [before, after] = rankings(army, 'defense', 'damage', pool);
    assert.equal(before.rows.findIndex((r) => r.name === 'Elm'), 2);
    assert.equal(after.rows.at(-1).name, 'Elm');
  }
});

test('tanks are ranked on doing the job, not on staying safe', () => {
  for (const side of ['offense', 'defense']) {
    const tanks = MATCH.filter((p) => p.role === 'tank' && p.side === side);
    for (const pool of ['army', 'side', 'team']) {
      assert.notEqual(first(tanks, damagePerDeath), first(tanks, (p) => playerScore(p, MATCH)[pool]));
    }
  }
});

test('taking less damage raises a tank score', () => {
  const tank = find('Alder');
  const lighter = { ...tank, taken: tank.taken - 2 };
  const army = MATCH.map((p) => (p === tank ? lighter : p));
  assert.ok(playerScore(lighter, army).side > sideScore(tank));
});

test('the healer with the bigger healing number is not first if their team dies more', () => {
  const [fir, laurel] = [find('Fir'), find('Laurel')];
  assert.ok(laurel.healing > fir.healing);
  assert.ok(healerReport(laurel, MATCH).teamDeathShare > healerReport(fir, MATCH).teamDeathShare);
});

test('heal rates stop at 150%', () => {
  assert.equal(healerReport({ ...find('Fir'), healing: 1000 }, MATCH).teamHealRate, 150);
});

test('support example: the person who closes the most tickets does not win', () => {
  const byScore = [...SUPPORT_TEAM].sort((a, b) => fairTicketScore(b) - fairTicketScore(a)).map((p) => p.name);
  assert.deepEqual(byScore, ['Lark', 'Finch', 'Robin', 'Jay', 'Wren']);
});
