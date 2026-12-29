import { useState } from 'react';
import Rankings from './Rankings.jsx';
import { fairTicketScore, SUPPORT_TEAM, ticketPoints } from './support.js';

const rank = (value) => SUPPORT_TEAM.map((p) => ({ name: p.name, value: value(p) })).sort((a, b) => b.value - a.value);
const BEFORE = { title: 'Tickets closed', short: 'tickets closed', rows: rank((p) => p.closed), format: String };
const AFTER = { title: 'Fair score', short: 'the fair score', rows: rank(fairTicketScore), format: (v) => v.toFixed(1) };

const stripesFor = (name) => {
  const points = Object.entries(ticketPoints(SUPPORT_TEAM.find((p) => p.name === name)));
  const total = points.reduce((sum, [, p]) => sum + p, 0);
  return points.map(([stat, p]) => [stat, p / total]);
};

export default function SupportTeam() {
  const [picked, setPicked] = useState('Wren');
  const { closed, hard, reopened } = SUPPORT_TEAM.find((p) => p.name === picked);
  return (
    <section className="wrap support">
      <div>
        <h2>It works outside games too</h2>
        <p>Here's a support team. Rank them by tickets closed and Wren is the star. But Wren takes the easy ones, and many come back.</p>
        <p>This score uses the same method as mine: a share of the team's work, with hard tickets worth the most, adjusted within limits for tickets that come back.</p>
        <p className="job">{picked} closed {closed} tickets. {hard} were hard ones, and {reopened} came back.</p>
        <p className="note">Made-up team and numbers.</p>
      </div>
      <div><Rankings before={BEFORE} after={AFTER} stripesFor={stripesFor} picked={picked} onPick={setPicked} /></div>
    </section>
  );
}
