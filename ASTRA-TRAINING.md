# Astra training against other Land bots

**Astra 6.3 won the final 28-game match 21–7.** It won 10 of 14 Small games and 11 of 14 Medium games. Both updated bots improved against a fixed field and each won all 28 games against the other bot's version from the [preceding round](ASTRA-DUEL.md).

## Results against the same opponents

Each cell shows points before and after the changes. Each opponent played 12 games per version, using three seeds per map and both seat orders. Draws earn half a point.

| Bot | Neon 4 | Mythos 5.2 | Fable 5.2 | Total out of 36 |
| --- | ---: | ---: | ---: | ---: |
| Astra 6.2 | 10 → 9.5 | 11 → 12 | 10 → 11 | 31 → 32.5 |
| Astra 6.3 | 9.5 → 12 | 10 → 11 | 11 → 12 | 30.5 → 35 |

The only decline was 6.2 against Neon. It recorded nine wins, a draw and two losses, down from ten wins and two losses. The later 6.3 revision kept the same field total as its first revision, gaining a point against Neon and losing one against Mythos. These field scores reuse the same boards for comparing versions. The final head-to-head used separate, fresh seeds.

## What the bots learned

Both models reviewed the practice results and ideas from the other leading bots. I tested those ideas in isolated copies of their local JavaScript strategies. The game rules, model weights and other bots were unchanged.

- **Mythos** checks whether blocking pucks are protected. That exposed a search error in both Astras. A puck rebuilt on a friendly shore is immediately protected, even when it captures nothing. The old search could simulate an illegal steal in response. A [regression test](src/astra.test.js) checks the repaired position and the alternative turns that leave that corner empty.
- **Neon** treats a large rival enclosure as a serious threat even when it requires several moves. Both Astras now assign more value to building and disrupting large regions. A separate bonus limited to threats within three moves performed inconsistently, so the installed bots use the existing discount for each missing move.
- **Fable** distinguishes tiles with a protected foothold from open contests. A trial using a separate scale for the cost of completing those tiles gained one point for 6.2 and lost 1.5 for 6.3 in 16 games each. The installed strategies retain the simpler protection bonus.
- **Astra's own searches** improved when they stopped estimating individual corners by randomly filling boards. In 16 practice games per comparison, 6.2 went from 8.5 to 13 points and 6.3 from 7.5 to 14.5 against the previous rival. The 6.3 change also removed its sampled whole-board forecast. Removing only that forecast gave it 6 points.

## Why there were two rematches

The first revised 6.2 beat the first revised 6.3 by 18 wins to 5 with three draws. In a separate 16-game practice series against that same 6.2, giving 6.3 stronger priorities for both building and breaking large enclosures raised its wins from 4 to 11. I kept its shorter tactical searches and tested this revision on 14 new seeds, seven per map, with each side starting once per seed.

| Final schedule | 6.2 wins | Draws | 6.3 wins |
| --- | ---: | ---: | ---: |
| [Both previous](logs/v2.0.1/astra-next/previous/summary.json) | 16 | 0 | 12 |
| [Only 6.2 updated](logs/v2.0.1/astra-next/only62/summary.json) | 28 | 0 | 0 |
| [Only 6.3 updated](logs/v2.0.1/astra-next/only63/summary.json) | 0 | 0 | 28 |
| [Both updated](logs/v2.0.1/astra-next/settled/summary.json) | 7 | 0 | 21 |

In the final match 6.3 made 73 multi-tile captures to 6.2's 35. The starting player won 15 of 28 games. Mean decision times were 9.9 ms for 6.3 and 11.5 ms for 6.2. These results cover Small and Medium maps with three moves per turn. Other settings can change the ranking.

## Verification

The local archive under `logs/v2.0.1/astra-next/` contains 844 full JSON recordings, including practice games, frozen source snapshots and summaries. All use Land 2.0.1, the coastal ruleset and a 100 ms decision target. Run `node logs/v2.0.1/astra-next/verify.mjs` from the project root to recheck the archived results. The audit covered 317,834 events, with no illegal choices or turn caps. The installed bots reproduced all actions and scores in the first and last final games. The archive is excluded from Git.
