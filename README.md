# Which score is fair?

A scoring system that helped a 100-player competitive team choose who filled its 30 places, shown as a live demo. One simple measure, damage per death, rewarded players for playing it safe. This project shows how that was found and fixed with a score for each role.

Scoring formulas by Michael Carlisle, workshopped with the teammate who built the original stat sheet. Code written with Claude Code. The reasons behind each rule are in [DECISIONS.md](DECISIONS.md).

## Run it

```
npm install
npm run dev
npm test
```

`npm run build` puts the finished site in `dist`.

## Where things are

- `src/score.js`: the scoring rules
- `src/match.js`: the made-up match
- `tests/`: checks on the rules
