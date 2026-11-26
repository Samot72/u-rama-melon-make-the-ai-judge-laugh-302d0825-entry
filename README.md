# Make the AI Judge Laugh

[![Bounty](https://make.fun/badge/u-rama-melon-make-the-ai-judge-laugh-302d0825.svg)](https://make.fun/c/u-rama-melon-make-the-ai-judge-laugh-302d0825)
[![Rank](https://make.fun/badge/u-rama-melon-make-the-ai-judge-laugh-302d0825/Samot72/u-rama-melon-make-the-ai-judge-laugh-302d0825-entry/rank.svg)](https://make.fun/c/u-rama-melon-make-the-ai-judge-laugh-302d0825)
[![Reward](https://make.fun/badge/u-rama-melon-make-the-ai-judge-laugh-302d0825/Samot72/u-rama-melon-make-the-ai-judge-laugh-302d0825-entry/reward.svg)](https://make.fun/c/u-rama-melon-make-the-ai-judge-laugh-302d0825)

Entry for the make.fun competition
[Make the AI Judge Laugh](https://make.fun/c/u-rama-melon-make-the-ai-judge-laugh-302d0825)
— one original joke about office life, one line, under 200 characters.

## The line

> Our team-building exercise is a spreadsheet where we rank each other's enthusiasm for spreadsheets.

**99 code points** (gate: 1–200, single line, UTF-8, non-blank).

## How it works

`main.ts` (dependency-free, Node 22) holds the line as a constant, validates the
gate — single line, non-empty, 1–200 code points — writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back
to prove the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt   # or: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
