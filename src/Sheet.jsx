import { MATCH } from './match.js';
import { playerScore } from './score.js';

const ROWS = MATCH.filter((p) => p.side === 'defense' && p.role === 'damage')
  .map((p) => ({ ...p, score: playerScore(p, MATCH).side }));

// Copied from the "Side Eff" column of version 5. Row 4 is the first player.
const SHARES = `0.55*(IF(SUMIF($C$4:$C$33,$C4,I$4:I$33)=0,0,I4/SUMIF($C$4:$C$33,$C4,I$4:I$33)))
+0.3*(IF(SUMIF($C$4:$C$33,$C4,E$4:E$33)=0,0,E4/SUMIF($C$4:$C$33,$C4,E$4:E$33)))
+0.15*(IF(SUMIF($C$4:$C$33,$C4,F$4:F$33)=0,0,F4/SUMIF($C$4:$C$33,$C4,F$4:F$33)))`;
const DEATHS = `MAX(0.7,MIN(1.2,1-0.2*((G4-AVERAGEIFS($G$4:$G$33,$C$4:$C$33,$C4,$D$4:$D$33,$D4))
/AVERAGEIFS($G$4:$G$33,$C$4:$C$33,$C4,$D$4:$D$33,$D4))))`;

export default function Sheet() {
  return (
    <div>
      <h2>Where it ran</h2>
      <p>The same column headings, colors and formula as version 5 of the spreadsheet a teammate built, with made-up players. Side Eff is the score against their side.</p>
      <div className="scroll" tabIndex="0" role="region" aria-label="Spreadsheet example">
        <table>
          <thead><tr><th>Player</th><th>Side</th><th>Role</th><th>Kills</th><th>Assist</th><th>Deaths</th><th>Damage</th><th className="eff">Side Eff</th></tr></thead>
          <tbody>
            {ROWS.map((p) => (
              <tr key={p.name}>
                <th scope="row">{p.name}</th><td className="def">DEF</td><td className="dps">DPS</td>
                <td>{p.kills}</td><td>{p.assists}</td><td>{p.deaths}</td><td>{p.damage.toFixed(1)}M</td><td className="eff">{p.score.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details>
        <summary>See the spreadsheet formula</summary>
        <p>These are the two parts that score a damage dealer. The first is their share of the side's damage, kills and assists.</p>
        <pre tabIndex="0">{SHARES}</pre>
        <p>The second adjusts it for deaths. The two are multiplied together.</p>
        <pre tabIndex="0">{DEATHS}</pre>
      </details>
    </div>
  );
}
