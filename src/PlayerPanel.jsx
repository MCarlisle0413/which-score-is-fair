import { playItSafe } from './match.js';
import { healerReport, playerScore, pointsByStat } from './score.js';

const SLIDERS = {
  siege: ['Siege damage', 10, 0.5, 'M'],
  damage: ['Damage', 25, 0.5, 'M'],
  kills: ['Kills', 30, 1, ''],
  assists: ['Assists', 100, 1, ''],
  taken: ['Damage taken', 15, 0.5, 'M'],
  healing: ['Healing', 40, 0.5, 'M'],
  deaths: ['Deaths', 12, 1, ''],
};
const JOBS = { damage: 'damage dealer', tank: 'tank', healer: 'healer' };
const POOL_NAMES = { army: 'the whole army', side: 'their side', team: 'their team of five' };
const signed = (n) => (n > 0 ? `+${n}%` : n < 0 ? `−${-n}%` : 'no change');

// What to show for this player: a headline number, what each slider adds to it, and a closing note.
function summarize(player, army, pool) {
  if (player.role === 'healer') {
    const report = healerReport(player, army);
    const [deaths, team, side] = [report.teamDeathShare, report.teamHealRate, report.sideHealRate].map(Math.round);
    return {
      headline: `${deaths}%`,
      caption: "of the side's deaths came from this team",
      points: {},
      effects: { healing: `heals ${team}% of team's damage`, deaths: 'counts toward the team' },
      note: `That's ${side}% of the damage the whole side took. A big healing number means less if the team keeps dying.`,
    };
  }
  const points = pointsByStat(player, army);
  const base = Object.values(points).reduce((a, b) => a + b, 0);
  const scores = playerScore(player, army);
  const effects = Object.fromEntries(Object.entries(points).map(([stat, p]) => [stat, `${p.toFixed(1)} points`]));
  effects.deaths = signed(base === 0 ? 0 : Math.round((scores[pool] / base - 1) * 100));
  const [vsArmy, vsSide, vsTeam] = [scores.army, scores.side, scores.team].map((s) => s.toFixed(1));
  return {
    headline: scores[pool].toFixed(1),
    caption: `points, compared with ${POOL_NAMES[pool]}`,
    points,
    effects,
    note: `The formula runs three times. ${player.name} scores ${vsArmy} against the army, ${vsSide} against the side and ${vsTeam} against the team.`,
  };
}

export default function PlayerPanel({ player, army, pool, onChange, onReset }) {
  const isHealer = player.role === 'healer';
  const { headline, caption, points, effects, note } = summarize(player, army, pool);
  return (
    <form className="panel" onSubmit={(e) => e.preventDefault()}>
      <div className="panel-head">
        <h2>{player.name}, {JOBS[player.role]}</h2>
        <p className="headline"><b>{headline}</b> {caption}</p>
      </div>
      {!isHealer && (
        <div className="makeup" aria-hidden="true">
          {Object.entries(points).map(([stat, p]) => <i key={stat} className={stat} style={{ width: `${p * 2}%` }} />)}
        </div>
      )}
      {Object.keys(effects).map((stat) => {
        const [label, max, step, unit] = SLIDERS[stat];
        return (
          <label key={stat} style={{ '--c': `var(--${stat})`, '--at': `${(100 * player[stat]) / max}%` }}>
            <span>{label} <output>{player[stat]}{unit}</output></span><em>{effects[stat]}</em>
            <input type="range" min="0" max={max} step={step} value={player[stat]} aria-label={label}
              onChange={(e) => onChange({ [stat]: Number(e.target.value) })} />
          </label>
        );
      })}
      <div className="actions">
        {!isHealer && <button type="button" className="main" onClick={() => onChange(playItSafe(player))}>Play it safe</button>}
        <button type="button" onClick={onReset}>Reset match</button>
      </div>
      {!isHealer && <small>Play it safe halves everything they did and cuts them to one death.</small>}
      <small>{note}</small>
    </form>
  );
}
