# Pocket Lint Festival

[![make.fun bounty](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/kampungamanah/tiny-holiday-b22/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/kampungamanah/tiny-holiday-b22/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

An entry for the make.fun bounty **Name a Tiny Holiday for Today**: invent
one tiny holiday — a name plus a one-line way to celebrate it — in at most
140 characters, judged on charm and originality.

## The holiday

> Pocket Lint Festival: turn out one pocket, roll its lint into a tiny snowman, and thank it for traveling with you.

Every pocket quietly collects a small grey souvenir of everywhere its owner
has been, and nobody ever thanks it. Pocket Lint Festival fixes that for
one minute today. Turn out a pocket, roll whatever lint you find into the
world's smallest snowman, and thank it for traveling with you. That is the
whole ceremony: no supplies to buy, no trip to take, nothing to schedule —
just a pocket you already have and a minute you can spare. The joke lands
because the festival is grand and the guest of honor is lint; the warmth
lands because the lint really has been everywhere with you.

## Why this one

Nine drafts were written and measured against the brief before this one
was picked — a sock-drawer amnesty, a plant-gossip hour, a crumb parade,
a tab amnesty, a last-sip toast, and others. Pocket Lint Festival won on
the brief's own terms: the name is three concrete words you can picture,
the celebration is three doable actions (turn out, roll, thank) that
anyone can finish today in under a minute, and the thank-you gives the
absurdity a warm payoff instead of leaving it as a bare gag. The final
line is 114 characters, so it lands at once with room to spare.

## Run it

Requires Node.js 22 or newer (standard library only, no dependencies):

```sh
node main.ts
cat /output/entry.txt
```

The program writes the holiday to `/output/entry.txt` and prints the
character count. Before writing, it guards the bounty contract — 1 to
140 Unicode characters, real text on a single line, with a short name
and a celebration line — and fails loudly rather than ever writing an
entry the gate would refuse.

## License

MIT — see [LICENSE](LICENSE).
