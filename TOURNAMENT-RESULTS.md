# Land 2.0.3 bot results

## 1,100-game release league

14 December 2026 · [Play Land](https://alexpach.github.io/land/) · [Published standings](https://alexpach.github.io/land/results/) · [Match scores (CSV)](public/results/land-203-neon.csv) · [Reproduce the schedule](TOURNAMENT.md#run-the-1100-game-league)

**Astra 6.3 won with 183 points in 200 games.** Astra 6.2 finished second with 179. Mythos 5.2 held third with 120, just three points ahead of Neon 4.

| Rank | Bot | Wins | Draws | Losses | Points | Small | Medium | First | Second | Mean tiles |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Astra 6.3 | 182 | 2 | 16 | 183 | 87.5 | 95.5 | 92.5 | 90.5 | 34.965 |
| 2 | Astra 6.2 | 178 | 2 | 20 | 179 | 86.5 | 92.5 | 93 | 86 | 33.445 |
| 3 | Mythos 5.2 | 118 | 4 | 78 | 120 | 51 | 69 | 62.5 | 57.5 | 20.735 |
| 4 | Neon 4 | 114 | 6 | 80 | 117 | 62.5 | 54.5 | 66 | 51 | 22.665 |
| 5 | Neon Old | 97 | 7 | 96 | 100.5 | 47.5 | 53 | 56 | 44.5 | 21.700 |
| 6 | Hard | 82 | 9 | 109 | 86.5 | 43.5 | 43 | 54.5 | 32 | 20.520 |
| 7 | Terra 6.1 | 73 | 10 | 117 | 78 | 43 | 35 | 40 | 38 | 21.740 |
| 8 | Fable 5.2 | 69 | 8 | 123 | 73 | 42 | 31 | 46 | 27 | 18.410 |
| 9 | Sonnet 5.5 | 68 | 7 | 125 | 71.5 | 38 | 33.5 | 39.5 | 32 | 18.940 |
| 10 | Sol 6.2 | 50 | 8 | 142 | 54 | 28 | 26 | 32 | 22 | 19.495 |
| 11 | Luna 6 | 34 | 7 | 159 | 37.5 | 20.5 | 17 | 23.5 | 14 | 18.715 |

A win earns one point and a draw earns half. Mean territory breaks ties. Each map and each starting seat accounts for 100 games per bot. Astra 6.3 won 12 of 20 against Astra 6.2. They split Small 5–5, then 6.3 won seven of ten on Medium. Both earned 171 points in their other 180 games.

### Neon 4 vs Neon Old

Neon 4 finished fourth with 117 points. Neon Old, the engine called Neon 4 in version 2.0.2, finished fifth with 100.5. Small maps accounted for 15 of the 16.5 points between them. In their 20 games against each other, Neon 4 won 11, drew one and lost eight. It earned 6.5 points on Small to Neon Old’s 3.5. They split Medium 5–5.

Against their nine other opponents, Neon 4 scored 105.5 points and Neon Old scored 92. The largest differences favored Neon 4 against Fable 5.2 (+4.5) and Mythos 5.2 (+4). Each engine faced the same opponents on different seeds. Each score is out of 20.

| Opponent | Neon 4 | Neon Old | Difference |
| --- | ---: | ---: | ---: |
| Hard | 12 | 13 | -1 |
| Astra 6.3 | 4.5 | 2 | +2.5 |
| Sol 6.2 | 14.5 | 15 | -0.5 |
| Astra 6.2 | 2.5 | 2.5 | 0 |
| Fable 5.2 | 14 | 9.5 | +4.5 |
| Terra 6.1 | 16 | 13.5 | +2.5 |
| Luna 6 | 19 | 17 | +2 |
| Mythos 5.2 | 7 | 3 | +4 |
| Sonnet 5.5 | 16 | 16.5 | -0.5 |
| **Total** | **105.5** | **92** | **+13.5** |

### Schedule and checks

Each pair of bots played five seeds on Small and five on Medium, swapping seats on each seed. With three moves per turn, the league finished with 35 draws and no illegal moves. One game reached the turn limit and was scored by territory. The starting player won 588 games and the second player won 477. The decision target was 100 ms.

We checked all 550 seed pairs, verified the frozen strategies and reconstructed final territory from 385,533 logged events. The local archive is under `logs/v2.0.3/land-203-neon/`. The [previous tournament](#1000-game-league-with-the-two-move-search) used the same Astra strategies and a different schedule.

## Land 2.0.2 results

Earlier tables use the name Neon 4 for the engine now called Neon Old.

## 1,000-game league with the two-move search

14 December 2026 · [Play Land](https://alexpach.github.io/land/) · [Published standings](https://alexpach.github.io/land/results/) · [Match scores (CSV)](public/results/land-202-two-move.csv) · [Reproduce the schedule](TOURNAMENT.md#run-a-1000-game-league)

**Astra 6.3 won the league with 186 wins in 200 games.** Astra 6.2 finished second with 172 points. Mythos 5.2 took third with 119. Astra 6.3 beat Astra 6.2 in 16 of their 22 games. It won 7 of 10 on Small and 9 of 12 on Medium.

| Rank | Bot | Wins | Draws | Losses | Points | Small | Medium | First | Second | Mean tiles |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Astra 6.3 | 186 | 0 | 14 | 186 | 89 | 97 | 93 | 93 | 35.750 |
| 2 | Astra 6.2 | 172 | 0 | 28 | 172 | 83 | 89 | 88 | 84 | 32.635 |
| 3 | Mythos 5.2 | 116 | 6 | 78 | 119 | 48.5 | 70.5 | 63.5 | 55.5 | 20.250 |
| 4 | Neon 4 | 98 | 5 | 97 | 100.5 | 46.5 | 54 | 48 | 52.5 | 21.165 |
| 5 | Fable 5.2 | 85 | 7 | 108 | 88.5 | 50 | 38.5 | 44 | 44.5 | 18.895 |
| 6 | Hard | 73 | 6 | 121 | 76 | 37.5 | 38.5 | 42.5 | 33.5 | 20.215 |
| 7 | Sonnet 5.5 | 71 | 7 | 122 | 74.5 | 45.5 | 29 | 38 | 36.5 | 18.735 |
| 8 | Sol 6.2 | 68 | 9 | 123 | 72.5 | 39.5 | 33 | 38.5 | 34 | 20.275 |
| 9 | Terra 6.1 | 65 | 12 | 123 | 71 | 40.5 | 30.5 | 38.5 | 32.5 | 21.145 |
| 10 | Luna 6 | 37 | 6 | 157 | 40 | 20 | 20 | 21.5 | 18.5 | 17.000 |

Each bot played 100 games per map and started 50 of them. A win earns one point and a draw earns half. Mean territory breaks ties. Small and Medium show points by map. First and Second show points by starting seat.

### How much did the change help?

We replayed all 200 of Astra 6.3’s games with its previous strategy, keeping the opponent, map, seed and starting seats the same. The new strategy earned 186 points, up from 182. It improved 11 outcomes, lost ground in 7 and matched the other 182. Small maps accounted for 3.5 of the four additional points. The earlier strategy scored 85.5 on Small and 96.5 on Medium.

Like Astra 6.2, Astra 6.3 now checks whether removing a blocking puck and replacing it on the same corner will close a loop. The share of steals that led to an immediate capture this way rose from 9.8% to 12.7%. We counted a steal when the bot removed a rival puck. To count as a conversion, the bot had to place its own puck on that corner in the same turn and capture land with that placement. The previous bot converted 219 of 2,244 steals. The new bot converted 278 of 2,191.

| Opponent | Games | Previous 6.3 points | Updated 6.3 points | Change |
| --- | ---: | ---: | ---: | ---: |
| Astra 6.2 | 22 | 15.5 | 16 | +0.5 |
| Mythos 5.2 | 22 | 21 | 22 | +1 |
| Neon 4 | 22 | 20 | 21 | +1 |
| Fable 5.2 | 22 | 19 | 20 | +1 |
| Hard | 24 | 21.5 | 22 | +0.5 |
| Sonnet 5.5 | 22 | 22 | 22 | 0 |
| Sol 6.2 | 22 | 21 | 21 | 0 |
| Terra 6.1 | 22 | 21 | 21 | 0 |
| Luna 6 | 22 | 21 | 21 | 0 |
| **Total** | **200** | **182** | **186** | **+4** |

The previous strategy already won 14 games, drew three and lost five against 6.2 on these 11 seeds. The change added half a point in that matchup. The other 3.5 points came against Mythos, Neon, Fable and Hard. Results on different boards can vary.

### Schedule and checks

Each of 500 new seeds was played twice with seats reversed. Each pair of bots played 22 or 24 games with three moves per turn. The league had 29 draws and no illegal moves. Four games reached the turn limit and were scored by territory. The starting player won 501 games and the second player won 470. The decision target was 100 ms. Only Astra 6.3 changed from [the previous field](https://github.com/alexpach/land/tree/d708dd6). The 200 control replays are excluded from the standings.

All 1,200 recordings were checked against the schedule and final territory was reconstructed from the event logs. The local archive is under `logs/v2.0.2/land-202-two-move/`. The CSV lists each game once. The last four columns give the score, winner and ending for the previous 6.3 in the same seats, and are blank for games without 6.3.

## Earlier 1,000-game league before the two-move update

14 December 2026 · [Play Land](https://alexpach.github.io/land/) · [Published standings](https://alexpach.github.io/land/results/) · [Reproduce the schedule](TOURNAMENT.md#run-a-1000-game-league)

**Astra 6.2 won the league with 183.5 points from 200 games.** Astra 6.3 finished two points behind. Mythos 5.2 took third with 127 points.

| Rank | Bot | Wins | Draws | Losses | Points | Small | Medium | Mean tiles |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Astra 6.2 | 182 | 3 | 15 | 183.5 | 88.5 | 95 | 35.460 |
| 2 | Astra 6.3 | 181 | 1 | 18 | 181.5 | 86.5 | 95 | 35.090 |
| 3 | Mythos 5.2 | 123 | 8 | 69 | 127 | 57.5 | 69.5 | 20.250 |
| 4 | Neon 4 | 103 | 4 | 93 | 105 | 50.5 | 54.5 | 20.180 |
| 5 | Hard | 83 | 11 | 106 | 88.5 | 49 | 39.5 | 20.595 |
| 6 | Fable 5.2 | 81 | 6 | 113 | 84 | 47 | 37 | 18.860 |
| 7 | Terra 6.1 | 69 | 8 | 123 | 73 | 38.5 | 34.5 | 21.680 |
| 8 | Sol 6.2 | 67 | 5 | 128 | 69.5 | 39 | 30.5 | 19.715 |
| 9 | Sonnet 5.5 | 51 | 3 | 146 | 52.5 | 26 | 26.5 | 18.235 |
| 10 | Luna 6 | 32 | 7 | 161 | 35.5 | 17.5 | 18 | 16.635 |

Small and Medium show points out of 100 on each map. A win earns one point and a draw earns half. Mean territory breaks ties.

Astra 6.2 beat Astra 6.3 12–10. It won 7–5 on Small and tied 5–5 on Medium. Both earned 171.5 points in their other 178 games, so their head-to-head result accounted for the entire gap.

The league used the same bot strategies as the v2.0.1 release and 500 new seeds. Each seed was played twice with seats reversed. Each bot played 100 games per map, starting 50 of them, with three moves per turn and a 100 ms decision target. Each bot faced eight opponents 22 times and one opponent 24 times. Score changes since the previous league reflect the new schedule and seeds.

The league had 28 draws and no illegal moves. Four games reached the turn limit and were scored by territory. The starting player won 522 games and the second player won 450. All 1,000 recordings were checked against the schedule and final scores. The local archive is under `logs/v2.0.2/land-202-dec14/`.

The ranking stayed the same when we gave every opponent and map combination equal weight. Astra 6.2 earned 91.48% of the available points on that basis and Astra 6.3 earned 90.88%. The two Astras met on only 11 distinct seeds. They split six seed pairs. Astra 6.2 swept three and Astra 6.3 swept two. One more split in place of a 6.2 sweep would have tied their league points.

## Land 2.0.1 release standings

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
