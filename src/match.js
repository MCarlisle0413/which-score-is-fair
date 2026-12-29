// A made-up match: 20 players, four teams of five. Damage, damage taken, healing and siege are in millions.
// `matches` is how many matches the player has played this season.
const row = (name, side, team, role, matches, kills, assists, deaths, damage, taken, healing, siege) =>
  ({ name, side, team, role, matches, kills, assists, deaths, damage, taken, healing, siege });

export const MATCH = [
  row('Aspen',   'offense', 1, 'tank',    9,  4, 60, 3,  5.0, 8.0,  0,   1.0),
  row('Birch',   'offense', 1, 'damage',  8,  9, 40, 4,  8.5, 3.5,  0,   6.0),
  row('Hazel',   'offense', 1, 'damage', 10, 15, 42, 3, 13.0, 3.0,  0,   0.5),
  row('Linden',  'offense', 1, 'damage',  7,  5, 38, 1,  6.0, 1.5,  0,   3.0),
  row('Maple',   'offense', 1, 'healer',  9,  0, 41, 3,  0.5, 2.0, 15.0, 0),
  row('Oak',     'offense', 2, 'tank',    8,  3, 35, 2,  4.5, 6.0,  0,   0.8),
  row('Poplar',  'offense', 2, 'damage',  9,  8, 44, 5,  9.0, 4.0,  0,   4.5),
  row('Rowan',   'offense', 2, 'damage',  6, 10, 33, 6,  9.5, 4.5,  0,   2.0),
  row('Spruce',  'offense', 2, 'damage',  8,  6, 47, 3,  7.0, 2.5,  0,   3.5),
  row('Willow',  'offense', 2, 'healer',  7,  0, 36, 4,  0.5, 2.5, 16.5, 0),
  row('Alder',   'defense', 3, 'tank',    9,  5, 62, 3,  6.0, 7.5,  0,   0),
  row('Cedar',   'defense', 3, 'damage',  8, 14, 48, 2, 12.5, 2.5,  0,   0),
  row('Dogwood', 'defense', 3, 'damage',  7,  9, 55, 3,  9.0, 3.0,  0,   0),
  row('Elm',     'defense', 3, 'damage',  6,  4, 30, 6,  7.5, 4.5,  0,   0),
  row('Fir',     'defense', 3, 'healer', 10,  0, 40, 2,  0.5, 1.5, 17.0, 0),
  row('Gorse',   'defense', 4, 'tank',    8,  3, 38, 2,  5.0, 6.0,  0,   0),
  row('Iris',    'defense', 4, 'damage',  9, 11, 36, 4, 10.0, 3.5,  0,   0),
  row('Juniper', 'defense', 4, 'damage',  8,  6, 58, 1,  6.5, 2.0,  0,   0),
  row('Kale',    'defense', 4, 'damage',  7,  8, 25, 5, 11.0, 4.0,  0,   0),
  row('Laurel',  'defense', 4, 'healer',  9,  0, 34, 6,  0.5, 4.5, 18.5, 0),
];

// Half the work and a single death: the easiest way to make damage per death look good.
export const playItSafe = (p) => ({
  ...p, damage: p.damage / 2, kills: Math.round(p.kills / 2), assists: Math.round(p.assists / 2), siege: p.siege / 2, deaths: 1,
});
