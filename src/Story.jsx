import Sheet from './Sheet.jsx';
import { DEATH_RULE, WEIGHTS } from './score.js';

const NAMES = { siege: 'siege', damage: 'damage', kills: 'kills', assists: 'assists', taken: 'low damage taken', deaths: 'low deaths' };
const JOBS = [
  ['Damage dealer on offense', WEIGHTS.offense, 'Siege damage is damage to objectives. It counts most, because that is the main job on offense.'],
  ['Damage dealer on defense', WEIGHTS.defense, 'Damage counts for more than kills. Enough pressure can break a team without a single kill.'],
  ['Tank', WEIGHTS.tank, 'Tanks start the fight and control the enemy, so assists count most.'],
];

// How a defense damage dealer was scored in each version of the spreadsheet.
const VERSIONS = [
  ['First draft', { damage: 40, kills: 25, assists: 20, deaths: 15 }, 'Each role got its own weights, blended half and half with a second set for offense or defense.'],
  ['Version 2', { kills: 40, damage: 30, deaths: 20, assists: 10 }, 'No more blending. Offense and defense got separate weights, and kills counted most.'],
  ['Version 3', { damage: 45, kills: 20, assists: 20, deaths: 15 }, "Scores became a share of the side's total, not a scale from worst player to best. Damage moved ahead of kills, because pressure matters more than the final hit."],
  ['Version 4', 'Damage ÷ deaths', 'Ratios replaced the single score. This is the one that rewarded playing it safe.'],
  ['Version 5', { damage: 55, kills: 30, assists: 15 }, 'Deaths became a multiplier with limits. They adjust the score instead of dividing it.'],
];

// What pushed scores away from how someone really played, and the rule that corrects it.
const SKEWS = [
  ['Inflated', [
    ['Playing it safe', 'Dividing damage by deaths made avoiding the fight look like skill.', 'Deaths now adjust a score within limits.'],
    ['Padding', 'On offense, big damage could hide that a player ignored the objective.', 'Siege damage now counts most.'],
    ['Big healing totals', "Healing reaches other teams, so it can look like more than a healer's own team got.", "Healers are now ranked by their team's share of the deaths."],
  ]],
  ['Deflated', [
    ['A second death', 'Going from one death to two cut damage per death in half.', 'Deaths can now take off 30% at most.'],
    ['Teammates who sat out', 'Their zero deaths pulled the average down, so everyone who played looked worse. In the demo match, one of them would move it from 3.5 deaths to 3.', 'Nobody counts until they have played five matches.'],
  ]],
];

const TURNED_DOWN = [
  ['Damage per death', 'It rewards players for staying out of the fight to protect their stats.'],
  ['Kills above damage', 'With enough pressure, healers use up their cooldowns, tanks use their defenses and damage dealers have to move. A team can crumble without a kill.'],
  ['One set of weights for both sides', 'Siege damage is the main job on offense, so a player there can post big damage and still not be doing it.'],
  ['Ranking players from their first match', 'A few matches are not enough to judge anyone by, and they skew the averages for everyone else.'],
];

function Weights({ weights }) {
  return (
    <div className="weights">
      {Object.entries(weights).map(([stat, weight]) => (
        <span key={stat} className={stat} style={{ flexGrow: weight }}><b>{weight}%</b> {NAMES[stat]}</span>
      ))}
    </div>
  );
}

function DeathCurve() {
  const { strength, lowest, highest } = DEATH_RULE;
  const x = (ratio) => 50 + ratio * 110;
  const y = (multiplier) => 24 + (highest - multiplier) * 280;
  const floor = 1 + (1 - lowest) / strength;
  return (
    <svg className="curve" viewBox="0 0 400 200" role="img"
      aria-label={`Line chart. The multiplier falls from ${highest} at zero deaths to 1 at the average, and stops at ${lowest}.`}>
      {[highest, 1, lowest].map((m) => (
        <g key={m}><line x1="50" x2="390" y1={y(m)} y2={y(m)} /><text x="4" y={y(m) + 5}>×{m.toFixed(1)}</text></g>
      ))}
      <text x={x(0)} y="190">0 deaths</text>
      <text x={x(1)} y="190" textAnchor="middle">average</text>
      <text x={x(floor)} y="190" textAnchor="middle">{floor}× average</text>
      <path d={`M${x(0)} ${y(highest)}L${x(floor)} ${y(lowest)}H390`} />
    </svg>
  );
}

export default function Story() {
  return (
    <>
      <section className="deep">
        <div className="wrap">
          <h2>What was skewing the scores</h2>
          <p>Reviewing the data together, we kept seeing numbers that didn't match how people had played. I looked for the cause of each one, and we workshopped the fix.</p>
          <div className="split">
            {SKEWS.map(([direction, items]) => (
              <div key={direction}>
                <h3 className="direction">{direction}</h3>
                <dl className="skews">{items.map(([cause, effect, fix]) => <div key={cause}><dt>{cause}</dt><dd>{effect} <b>{fix}</b></dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
        <details className="wrap more">
          <summary>See how the formulas work</summary>
          <div className="more-body">
            <div className="split">
              <Sheet />
              <div className="checks">
              <div>
                <h2>How it's checked</h2>
                <ul>
                  <li>Two players with the same role, side, team and stats get the same score.</li>
                  <li>Big damage without siege doesn't beat doing the job on offense.</li>
                  <li>A player under five matches changes nobody else's score.</li>
                  <li>For defense, tanks and healers, the results match my original formulas in the spreadsheet on a weekend of real matches.</li>
                </ul>
              </div>
              <div>
                <h2>What I'd improve</h2>
                <ul>
                  <li>When almost nobody dies, one death swings a score too far. If the average is half a death, a single death turns a 20% bonus into a 20% penalty.</li>
                  <li>Healing can reach other teams, so a healer can look like they covered more than their own. I treat those numbers as a guide.</li>
                </ul>
              </div>
              </div>
            </div>
            <div className="split">
              <div>
                <h2>It took five versions</h2>
                <p>This is how the spreadsheet scored a damage dealer on defense each time I changed the formula.</p>
                {VERSIONS.map(([version, weights, change]) => (
                  <article key={version}>
                    <h3>{version}</h3>
                    {typeof weights === 'string' ? <div className="weights"><span className="ratio"><b>{weights}</b></span></div> : <Weights weights={weights} />}
                    <p>{change}</p>
                  </article>
                ))}
                <p className="now">For this page I gave siege damage its own weight on offense again and compared deaths three ways instead of two.</p>
                <details>
                  <summary>What I turned down, and why</summary>
                  <dl>{TURNED_DOWN.map(([idea, why]) => <div key={idea}><dt>{idea}</dt><dd>{why}</dd></div>)}</dl>
                </details>
                <details>
                  <summary>How the healer score changed</summary>
                  <p>The first draft was mostly about healing: 55% healing, 25% assists and 20% low deaths. By version 3 it was 70% about how often the healer's own team died. A healer whose team keeps dying shouldn't score well, however big the healing number is. Since version 4, healers have been ranked by their team's share of the deaths.</p>
                </details>
              </div>
              <div>
                <h2>Each role is scored on its own job</h2>
                <p>Every number is a player's share of their side's total. The two sides are doing vastly different jobs, so I never compare their stats directly.</p>
                {JOBS.map(([job, weights, why]) => (
                  <article key={job}><h3>{job}</h3><Weights weights={weights} /><p>{why}</p></article>
                ))}
                <article><h3>Healer</h3><p>Healers are ranked by how often their own team died compared with the rest of the side. Healing is shown next to the damage the team took.</p></article>
                <div className="deaths-rule">
                  <h2>Then deaths adjust the score</h2>
                  <p>A tank or damage dealer can gain up to 20% or lose up to 30%. The formula runs three times, against different pools: the army of 30, the side of 15 and the team of five.</p>
                <p>Each pool only counts players in the same role. A healer naturally plays further back than a tank, so they're less likely to die.</p>
                  <p className="formula">1 − 0.2 × (deaths − average) ÷ average</p>
                  <p>The penalty is bigger than the bonus on purpose. The best ability is availability. The limits stop one unusual player from skewing the result.</p>
                  <DeathCurve />
                </div>
              </div>
            </div>
          </div>
        </details>
      </section>
      <section className="wrap split last">
        <div className="contact">
          <h2>Let's talk</h2>
          <p>I'm Michael Carlisle, a software developer and U.S. Air Force veteran. I'm looking for a software or front-end developer role that's remote, or near Fredericksburg, VA or Glenwood Springs, CO.</p>
          <p className="links">
            <a className="main" href="./Michael_Carlisle_Resume.pdf">See my resume</a>
            <a href="https://www.linkedin.com/in/michael-carlisle-7a8a14378">LinkedIn</a>
            <a href="https://github.com/MCarlisle0413">GitHub</a>
          </p>
        </div>
        <div>
          <h2>How it was made</h2>
          <p>A teammate built the stat sheet in 2026. We reviewed the data together, I came up with the formulas, and we workshopped them. For this page I set the rules and chose the weights. Claude Code wrote the React code from those decisions, and its math was checked against 113 scores in the spreadsheet.</p>
          <p>On other projects I've used Codex and Copilot. When the result isn't what I asked for, I prompt again and get more precise. When it's wrong, I revert it and start over.</p>
        </div>
      </section>
    </>
  );
}
