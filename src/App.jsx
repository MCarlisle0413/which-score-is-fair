import { useState } from 'react';
import { MATCH, playItSafe } from './match.js';
import Lineup from './Lineup.jsx';
import Rankings from './Rankings.jsx';
import PlayerPanel from './PlayerPanel.jsx';
import Story from './Story.jsx';
import SupportTeam from './SupportTeam.jsx';
import { rankings, stripes } from './rankings.js';

const SIDES = [['defense', 'Defense'], ['offense', 'Offense']];
const ROLES = [['damage', 'Damage dealers'], ['tank', 'Tanks'], ['healer', 'Healers']];
const POOLS = [['army', 'Whole army'], ['side', 'Their side'], ['team', 'Team of five']];
const DUTIES = {
  damage: 'Damage dealers put pressure on the other team and go for kills.',
  tank: 'Tanks start the fight and control the enemy, so others can finish it.',
  healer: 'Healers keep their team alive.',
};
const SPOTTED = [
  ['What I noticed', "One weapon's ultimate ability was much stronger than people were giving it credit for."],
  ['What I tried', 'I was one of the first to use it in team matches, and the first I know of to pair it with another weapon that suited tanks.'],
  ['What happened', 'I shared it with the team and most of our tanks switched. In time, all of the top 10 teams were using it.'],
];

// Every line here is also on Michael's resume.
const AT_WORK = [
  ['Finding the cause', 'In the Air Force, I diagnosed and fixed defects across Java, JavaScript and SQL in a records system used by 68,000+ aviators.'],
  ['Working as a team', 'I helped rebuild a React app for tracking programs and personnel in a team of six, showing our progress every week.'],
  ['Owning the result', 'I was the only front-end developer on a business app for the HVAC industry, from its first React screens to production releases.'],
  ['Checking the work', 'I ran performance and stress tests before every two-week release, and fixed security problems found by code scans.'],
];
const START = 'Juniper';

function Choice({ label, options, value, onChange }) {
  return (
    <div className="choice" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" className={id} aria-pressed={id === value} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  );
}

export default function App() {
  const [army, setArmy] = useState(MATCH);
  const [picked, setPicked] = useState(START);
  const [pool, setPool] = useState('side');
  const player = army.find((p) => p.name === picked);
  const { side, role } = player;
  const [before, after] = rankings(army, side, role, pool);

  const show = (nextSide, nextRole) =>
    setPicked(army.find((p) => p.side === nextSide && p.role === nextRole).name);
  const change = (stats) =>
    setArmy(army.map((p) => (p.name === picked ? { ...p, ...stats } : p)));

  // Elm does half as much and dies once. Damage per death rewards that and the new score doesn't.
  const cheat = () => {
    setArmy(MATCH.map((p) => (p.name === 'Elm' ? playItSafe(p) : p)));
    setPicked('Elm');
  };

  return (
    <>
      <header className="wrap">
        <strong>Michael Carlisle</strong>
        <nav>
          <a href="https://github.com/MCarlisle0413">GitHub</a>
          <a href="https://www.linkedin.com/in/michael-carlisle-7a8a14378">LinkedIn</a>
        </nav>
      </header>
      <main>
        <section className="wrap intro">
          <div>
            <h1><span>100 players.</span> <span>30 places.</span> <span>Which score is fair?</span></h1>
            <p>I coordinated matches for a competitive gaming team. A teammate built our stat sheet, we reviewed the data together, and I wrote the scoring formulas that helped us choose who played.</p>
          </div>
          <Lineup />
        </section>
        <section className="wrap trio about">
          <div>
            <h2>What it was for</h2>
            <p>The scores helped us fill the 30 places. With recordings of our matches, they also showed who needed extra help. The team peaked at 8th in a North American bracket of top teams.</p>
          </div>
          <div>
            <h2>Why it matters</h2>
            <p>People work toward the number they're judged on. Judge a support team only on tickets closed, and the hard problems get rushed. A good measure rewards the work you need.</p>
          </div>
          <div>
            <h2>What I did</h2>
            <p>I found what was inflating and deflating the scores, and wrote formulas to correct it. My teammate and I workshopped the fixes over five versions.</p>
          </div>
        </section>
        <section className="wrap demo" aria-label="Compare the two rankings">
          <div>
            <h2>Try to cheat the score</h2>
            <p className="how">Damage per death divides the damage a player did by how many times they died. My score rates each player on their own job: attacking, protecting or healing.</p>
            <p className="dare"><span>Elm is last on both. Have them do half as much and hide from the fight.</span> <button type="button" onClick={cheat}>Cheat as Elm</button></p>
            <div className="choices">
              <Choice label="Side" options={SIDES} value={side} onChange={(s) => show(s, role)} />
              <Choice label="Role" options={ROLES} value={role} onChange={(r) => show(side, r)} />
            </div>
            <p className="job">{DUTIES[role]}</p>
            {role !== 'healer' && (
              <div className="pool">
                <span>Compare deaths with</span>
                <Choice label="Compare deaths with" options={POOLS} value={pool} onChange={setPool} />
              </div>
            )}
            <Rankings before={before} after={after} stripesFor={(name) => stripes(army.find((p) => p.name === name), army)} picked={picked} onPick={setPicked} />
            <p className="note">A thicker ribbon means a better number, and its stripes are the stats that earned the score. Made-up match: 20 players, four teams of five.</p>
          </div>
          <PlayerPanel player={player} army={army} pool={pool} onChange={change} onReset={() => setArmy(MATCH)} />
        </section>
        <SupportTeam />
        <section className="wrap work spotted">
          <h2>Spotting what others missed</h2>
          <dl>{SPOTTED.map(([step, story]) => <div key={step}><dt>{step}</dt><dd>{story}</dd></div>)}</dl>
        </section>
        <section className="wrap work">
          <h2>The same skills at work</h2>
          <dl>{AT_WORK.map(([skill, proof]) => <div key={skill}><dt>{skill}</dt><dd>{proof}</dd></div>)}</dl>
        </section>
        <Story />
      </main>
    </>
  );
}
