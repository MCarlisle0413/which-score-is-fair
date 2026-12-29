// The problem in one picture: 100 players start as one crowd, then 30 of them move into six teams of five.
// Only the counts mean anything. Which dots move is arbitrary.
const DOTS = Array.from({ length: 100 }, (_, i) => ({
  from: [8 + (i % 20) * 24.4, 24 + Math.floor(i / 20) * 40],
  plays: (i * 37) % 100 < 30,
}));

function place(plays, n) {
  if (!plays) return [6 + (n % 35) * 13.8, 172 + Math.floor(n / 35) * 16];
  const team = Math.floor(n / 5);
  return [12 + (team % 3) * 172 + (n % 5) * 26, 46 + Math.floor(team / 3) * 48, team + 1];
}

export default function Lineup() {
  const count = { true: 0, false: 0 };
  return (
    <svg className="lineup" viewBox="0 0 484 196" role="img" aria-label="100 dots for the players. 30 stand in six teams of five, one color for each team. The other 70 wait below.">
      <text x="0" y="16">30 play</text>
      <text x="0" y="150">70 wait</text>
      {DOTS.map((dot, i) => {
        const [x, y, team] = place(dot.plays, count[dot.plays]++);
        return (
          <circle key={i} className={team ? `plays g${team}` : ''} cx={x} cy={y} r={dot.plays ? 10.5 : 4.5}
            style={{ '--dx': `${dot.from[0] - x}px`, '--dy': `${dot.from[1] - y}px`, '--small': dot.plays ? 0.5 : 1.15 }} />
        );
      })}
    </svg>
  );
}
