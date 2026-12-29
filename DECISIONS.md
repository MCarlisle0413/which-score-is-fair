# Decisions

Michael Carlisle made the scoring decisions below. Claude Code wrote the code from them.

| Decision | Why | Rejected |
| --- | --- | --- |
| Don't rank by damage per death | It rewards playing too safe to protect your stats | Damage per death, kept only as the comparison |
| Damage counts for more than kills | Steady pressure can break the other team without a kill | Rating kills highest |
| Offense: 30 damage, 20 kills, 10 assists, 40 siege | Siege damage is the main job on offense | One set of weights for both sides |
| Defense: 55 damage, 30 kills, 15 assists | Same as the original spreadsheet | |
| Death rule: strength 0.2, limits 0.7 to 1.2 | Limits stop outliers from skewing the result | Strength 0.3 with limits 0.7 to 1.3 |
| Same death rule on offense and defense | Players are compared differently, but the rule doesn't change | A stronger rule on defense |
| Compare deaths only with the same role | A healer naturally plays further back than a tank, so they're less likely to die | Comparing with everyone |
| Tanks: 50 assists, 35 damage, 15 low damage taken | Tanks start the fight and control the enemy, so assists matter most | |
| Healers: ranked by their team's share of the side's deaths | Same as the original spreadsheet | Ranking by total healing |
| Three separate scores: against the army of 30, the side of 15 and the team of 5 | Each one compares a player with a different pool | One average of the three |
| Deaths can cost 30% but only earn 20% | To punish deaths: "The best ability is availability" | Equal limits |
| Five matches before a player is ranked | A few matches aren't enough to judge by | Ranking everyone |

## Choices Claude made

Michael read the page on December 29, 2026 and approved it, apart from the overall score, which he had changed to three separate scores.

- The page's wording is based on Michael's written answers.
- Which reasons go with which spreadsheet version. The numbers come from the spreadsheets, and the reasons come from Michael's answers.
- The opening line, "100 players. 30 places. Which score is fair?", and the picture of 30 dots leaving a crowd of 100. The dots stand for the counts only.
- The colors, and the small spreadsheet example. Both come from version 5 of the spreadsheet, which a teammate built. The players are made up.
- "The same skills at work". Every fact comes from Michael's resume.
- The list of what inflated and deflated the scores, and which fix goes with which cause.
- The support team example. Its people, numbers and weights (60 for hard tickets, 40 for tickets closed) are made up. It uses the same limits as the death rule.
- "Let's talk": the line about looking for a software or front-end developer role, and the resume, which leaves out his phone number.
- The "Try to cheat the score" challenge, which turns his point about playing it safe into something visitors can test.
- The support team comparison at the top of the page.
- What the scores were used for: helping choose the 30 players and seeing who needed extra help. A teammate built the spreadsheet. The peak rank of 8th, in a North American bracket, is a team result, not credited to the scores.
- The two points under "What I'd improve".
- The colors, layout and "Play it safe" button.
- The demo opens on the score against their side.
- All three scores use the player's share of their side's stats. Only the death comparison changes.
- A player with fewer than five matches is left out of the totals as well as the averages.
- In damage per death, zero deaths counts as one.
- If nobody in the comparison group died, deaths don't change the score.
- The weapon story leaves out the names of the weapons, so the page doesn't name the game.
