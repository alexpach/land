# Land 2.0.1 bot results

## Release standings

13 December 2026 · [Play Land](https://alexpach.github.io/land/) · [Published standings](https://alexpach.github.io/land/results/) · [Release v2.0.1](https://github.com/alexpach/land/releases/tag/v2.0.1)

**Astra 6.3 won the release league with 68 wins in 72 games.** Astra 6.2 placed second with 62 wins. Neon 4 finished third with 44 points.

| Rank | Bot | Wins | Draws | Losses | Points | Mean tiles |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Astra 6.3 | 68 | 0 | 4 | 68 | 36.47 |
| 2 | Astra 6.2 | 62 | 0 | 10 | 62 | 33.79 |
| 3 | Neon 4 | 43 | 2 | 27 | 44 | 23.10 |
| 4 | Mythos 5.2 | 41 | 2 | 29 | 42 | 20.39 |
| 5 | Fable 5.2 | 32 | 4 | 36 | 34 | 18.68 |
| 6 | Hard | 28 | 5 | 39 | 30.5 | 20.31 |
| 7 | Terra 6.1 | 21 | 5 | 46 | 23.5 | 20.60 |
| 8 | Sol 6.2 | 21 | 4 | 47 | 23 | 19.42 |
| 9 | Sonnet 5.5 | 21 | 2 | 49 | 22 | 18.85 |
| 10 | Luna 6 | 9 | 4 | 59 | 11 | 17.89 |

We replayed the 360-game league schedule with the released bots after the final Astra training round. Each pairing played four games on Small and four on Medium. Every seed was played twice with starting seats reversed, with three moves per turn and a 100 ms decision target. Wins earned one point and draws half. There were 14 draws, no illegal choices and no turn caps.

Astra 6.3 won seven of its eight league games against Astra 6.2. It also won the [separate 28-game match](ASTRA-TRAINING.md) 21–7. The [first 26-game rematch](ASTRA-DUEL.md) used earlier strategies. Neither separate match counts toward this table.

The 256 fixed-opponent games used the same Hard and Neon 4 controls as the earlier leagues. Against those two opponents, Astra 6.3 rose from 15.5 to **31.5 out of 32**, and Astra 6.2 rose from 26 to **30.5 out of 32**. The other six candidates matched their earlier scores. Run `node scripts/compare_bots.mjs shore-two release-201` with the local recordings to check both schedules.

## Earlier leagues before the final Astra training

13 December 2026 · Coastal rules · 1,232 full game records

**Astra 6.2 won both earlier leagues.** It finished the second with 64 wins, two draws and six losses. Sol 6.2 had the largest league gain at three points. Sonnet 5.5 lost 7.5 points.

### Did the earlier revisions help?

Against the same two fixed opponents on separate seeds, the eight candidates scored **114 / 256 (44.5%)** in the first run and **124 / 256 (48.4%)** after revision. Comparing the same bot, opponent, map, seed and seat, the candidate earned more points in 31 games, fewer in 19 and the same in 206. Small maps held at 71 points out of 128. Medium maps rose from 43 to 53. Of the ten points gained, 9.5 came against Neon and 0.5 against Hard.

Mythos 5.2 gained the most against the two controls. It improved seven game outcomes and matched the other 25. Fable, Sonnet and Terra also gained points. The remaining four candidates matched their earlier totals.

Each league result is out of 72 points. The two rightmost columns show separate validation scores out of 32. A win earns one point and a draw earns half. Final W / D / L refers to the second league.

| Rank | Bot | League 1 | League 2 | Change | Final W / D / L | Fixed opponents | Change |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Astra 6.2 | 63 | 65 | +2 | 64 / 2 / 6 | 26 → 26 | 0 |
| 2 | Neon 4 | 47.5 | 49 | +1.5 | 48 / 2 / 22 | Fixed | n/a |
| 3 | Mythos 5.2 | 46.5 | 48 | +1.5 | 47 / 2 / 23 | 20.5 → 26.5 | +6 |
| 4 | Fable 5.2 | 37.5 | 38 | +0.5 | 36 / 4 / 32 | 14 → 16.5 | +2.5 |
| 5 | Hard | 35 | 35.5 | +0.5 | 33 / 5 / 34 | Fixed | n/a |
| 6 | Astra 6.3 | 31.5 | 30.5 | -1 | 30 / 1 / 41 | 15.5 → 15.5 | 0 |
| 7 | Terra 6.1 | 29 | 27 | -2 | 24 / 6 / 42 | 12 → 12.5 | +0.5 |
| 8 | Sol 6.2 | 24 | 27 | +3 | 24 / 6 / 42 | 12 → 12 | 0 |
| 9 | Sonnet 5.5 | 31.5 | 24 | -7.5 | 23 / 2 / 47 | 8.5 → 9.5 | +1 |
| 10 | Luna 6 | 14.5 | 16 | +1.5 | 14 / 4 / 54 | 5.5 → 5.5 | 0 |

The league redistributes a fixed pool of points. Unchanged players can move as their opponents change. The separate validation games compare each candidate with the same Hard and Neon 4 policies. Only four seed pairs per opponent per map went into validation. Small differences can depend on which seeds were used.

### What the earlier records show

- Astra 6.2 prioritized affordable multi-tile captures once at least 80% of corners were occupied. Its multi-tile placements rose from 125 to 155 across 72 league games.
- Astra 6.3 added a search for long walls with several gaps. In the Small rematch `rr_11_p2_ba`, the losing margin narrowed from 38 tiles to six. In the two Medium games on `rr_11_p1`, Astra 6.2 still completed captures of 33 and 30 tiles. Finding a defense in a replay did not guarantee a win.
- Sonnet penalized steals with no enclosure plan. Steals without a same-turn replacement fell from 16.7 to 4.3 per game. Its league score also fell, so the count alone is a poor measure of strategy quality.
- Sol tried to break opening stalemates. Luna and Terra reduced the value of low-impact steals. Fable examined more of the rival wall, and Mythos checked how securely it could block a threatened enclosure.

### Conditions and checks for the earlier leagues

Eight model authors received the same brief, public interface, test commands and access to their own fresh league records. The existing Neon 4 bot stayed fixed because its provider could not start a session. Hard was the other fixed control. All games used Land 2.0.1 with `coastal-torpedoes-v1`. No previous logs supplied training or evaluation games.

Both rounds used three moves per turn, Small and Medium maps, a 100 ms decision target and both seat orders. The first and second leagues each had 360 games. Each round also included 256 separate validation games. No league games reached the turn cap. Both validation sets also finished without caps. Across all 1,232 games, no bot required an illegal-move fallback.

Each run includes a source snapshot and full JSON records in the local log directory. Use the [benchmark guide](TOURNAMENT.md) for the schedule and scripts. On the original machine, run `node scripts/compare_bots.mjs shore-one shore-two` from the project root. The comparison checks frozen control code, engine files, seeds, seat assignments, scores and game completion. The local logs are excluded from Git. The audit reconstructed ownership and inventories from the event stream, checking final scores, goals, passes and all 3,848 torpedo routes and hit lists.

Six extra three-player checks per version tested one and six moves per turn. One initial one-move game reached its cap. Its revised replay ended normally. These checks and author development runs are excluded from the scores above.
