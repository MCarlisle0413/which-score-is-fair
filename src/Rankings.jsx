const PLACES = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
const placeOf = (rows, name) => rows.findIndex((r) => r.name === name);

function Column({ side, title, rows, format, picked, onPick }) {
  const byName = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className={side}>
      <h2>{title}</h2>
      <div className="rows">
        {byName.map((row) => {
          const place = rows.indexOf(row);
          return (
            <button key={row.name} type="button" aria-pressed={row.name === picked}
              aria-label={`${row.name}, ${PLACES[place]}, ${format(row.value)}`}
              style={{ '--place': place }} onClick={() => onPick(row.name)}>
              <span>{row.name}</span><b>{format(row.value)}</b>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Ribbon heights are in rows, so 1 would fill the whole row.
const THICKEST = 0.8;
const THINNEST = 0.05;

// One ribbon joins a player's two places. Its left edge is as thick as the first number, its right edge
// as thick as the new score, and its stripes are the stats that earned that score.
function Ribbon({ start, end, stripes, picked, onPick }) {
  let done = 0;
  const edge = ({ row, size }, part) => row + 0.5 - size / 2 + size * part;
  return (
    <g className={picked ? 'picked' : ''} onClick={onPick}>
      {stripes.map(([stat, part]) => {
        const [a, b] = [edge(start, done), edge(end, done)];
        done += part;
        const [c, d] = [edge(end, done), edge(start, done)];
        return <path key={stat} className={stat} d={`M0 ${a}C45 ${a} 55 ${b} 100 ${b}L100 ${c}C55 ${c} 45 ${d} 0 ${d}Z`} />;
      })}
    </g>
  );
}

// `before` and `after` are ranked lists of the same people. `stripesFor(name)` gives the stats behind a score.
export default function Rankings({ before, after, stripesFor, picked, onPick }) {
  const [from, to] = [before, after].map(({ rows }) => PLACES[placeOf(rows, picked)]);
  const count = before.rows.length;

  const end = ({ rows, lowestFirst }, name) => {
    const strength = (r) => (lowestFirst ? 100 - r.value : r.value);
    const row = placeOf(rows, name);
    const most = Math.max(...rows.map(strength)) || 1;
    return { row, size: Math.max(THINNEST, (THICKEST * strength(rows[row])) / most) };
  };
  // The picked player's ribbon is drawn last so it sits on top.
  const names = before.rows.map((r) => r.name).sort((a, b) => (a === picked) - (b === picked));

  return (
    <>
      <div className="rankings" style={{ '--count': count }}>
        <Column side="before" {...before} picked={picked} onPick={onPick} />
        <svg key={before.rows.map((r) => r.name).sort().join()} viewBox={`0 0 100 ${count}`} preserveAspectRatio="none" aria-hidden="true">
          {names.map((name) => (
            <Ribbon key={name} start={end(before, name)} end={end(after, name)} picked={name === picked}
              stripes={stripesFor(name)} onPick={() => onPick(name)} />
          ))}
        </svg>
        <Column side="after" {...after} picked={picked} onPick={onPick} />
      </div>
      <p className="verdict" aria-live="polite">
        {from === to ? `${picked} is ${from} either way.` : `${picked} is ${from} on ${before.short}, but ${to} on ${after.short}.`}
      </p>
    </>
  );
}
