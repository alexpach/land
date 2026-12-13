# Astra rematch in Land 2.0.1

**Astra 6.3 won 14 games to 12.** The original policies finished 23 to 3 in favor of 6.2 on the same schedule. Both bots now compete for large regions. The two-game lead is narrow, and the winning strategy differed by map size.

| Match | Astra 6.2 wins | Draws | Astra 6.3 wins |
| --- | ---: | ---: | ---: |
| Both original | 23 | 0 | 3 |
| Revised 6.2 against original 6.3 | 24 | 0 | 2 |
| Original 6.2 against revised 6.3 | 13 | 2 | 11 |
| Both revised | 12 | 0 | 14 |

Holding each opponent fixed, 6.2 improved from 23 to 24 points and 6.3 improved from 3 to 12 points. A win earns one point and a draw earns half. The larger gain came with a runtime cost. Against original 6.2, mean 6.3 decision time rose from 2.9 to 11.5 ms. In the rematch both averaged 11.6 ms. Timing includes machine contention.

## What changed

The models reviewed each other's source and the same development results. Practice used separate seeds against the original rival and stock Hard. The revisions change the local JavaScript strategies. No model weights changed.

- Original 6.2 looked for regions across the sphere, then tested turns against a reply and a follow-up. Original 6.3 focused on short gaps and defensive moves before using Hard's rollouts. Across 26 games they made 39 and 4 multi-tile captures respectively.
- [Both policies now search for large enclosures](src/game/AstraSearch.js). [6.2](src/game/bots/astra-6-2-high.js) explicitly tests removing a blocker and placing its own puck there, scoring both moves together. [6.3](src/game/bots/astra-6-3-high.js) keeps tactical checks and compares whole sequences against a common sample of future boards.
- Against unchanged 6.2, revised 6.3 made 56 multi-tile captures across 22 games, up from 4 across 4 games. On Medium seed 5 with 6.3 starting, a [2 to 46 loss](logs/v2.0.1/astra-duel/before/Medium-rr_1_p5_ba.json) became a [55 to 6 win](logs/v2.0.1/astra-duel/new63/Medium-rr_1_p5_ba.json). Choices affect which player receives each reward, so individual games are illustrative.

## What the separate tests showed

Each experimental copy of original 6.2 played original 6.3 on the same schedule. These tests are separate from the rematch.

| Original 6.2 with one change | Wins out of 26 |
| --- | ---: |
| Unchanged | 23 |
| Skip globe-wide region candidates | 20 |
| Skip both local and globe-wide region candidates | 18 |
| Skip reply and follow-up search | 22 |
| Zero out the individual corner influence bonus | 25 |

Removing region planning caused the largest drop. The remaining 18 wins suggest that region planning explains only part of the original gap. In a separate test after the rematch, revised 6.3 with its extra territory forecast disabled scored 14.5 points against original 6.2, compared with 12 with it enabled. The evidence favors learning to search for large enclosures and leaves the value of the extra forecast uncertain. Keep both tournament policies frozen and test that finding on fresh seeds before changing the forecast.

## Schedule and records

The current coastal rules, three moves per turn and a 100 ms decision target applied throughout. Every group used the same six Small and seven Medium seeds. Playing each seed twice with seats swapped gave each bot 13 starts. The starting player won 19 games in the final. Each bot won once on eight of the thirteen seeds. Astra 6.3 swept three pairs and 6.2 swept two.

| Rematch | Astra 6.2 wins | Astra 6.3 wins | First player wins |
| --- | ---: | ---: | ---: |
| Small | 4 | 8 | 8 |
| Medium | 8 | 6 | 11 |

The [rematch summary](logs/v2.0.1/astra-duel/final/summary.json) lists the 26 recordings. The local archive under `logs/v2.0.1/astra-duel/` also contains both source snapshots, the other eight groups, and full JSON events. Run `node logs/v2.0.1/astra-duel/verify.mjs` from the project root to check all 234 games. The checks matched schedules, replayed ownership changes, checked water routes and reconciled final scores and thresholds. No illegal choices or turn caps were recorded.
