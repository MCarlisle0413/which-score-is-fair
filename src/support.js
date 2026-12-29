// A made-up support team, scored the same way as the players: shares of the team's work, then a limited adjustment.
// The weights are only an example.
import { limitedAdjustment } from './score.js';

export const SUPPORT_TEAM = [
  { name: 'Wren', closed: 90, hard: 4, reopened: 16 },
  { name: 'Robin', closed: 72, hard: 10, reopened: 8 },
  { name: 'Lark', closed: 60, hard: 22, reopened: 4 },
  { name: 'Finch', closed: 50, hard: 15, reopened: 5 },
  { name: 'Jay', closed: 48, hard: 9, reopened: 7 },
];

const TICKET_WEIGHTS = { hard: 60, closed: 40 };
const total = (stat) => SUPPORT_TEAM.reduce((sum, p) => sum + p[stat], 0);

export const ticketPoints = (person) =>
  Object.fromEntries(Object.entries(TICKET_WEIGHTS).map(([stat, weight]) => [stat, (weight * person[stat]) / total(stat)]));

export function fairTicketScore(person) {
  const { hard, closed } = ticketPoints(person);
  return (hard + closed) * limitedAdjustment(person.reopened, total('reopened') / SUPPORT_TEAM.length);
}
