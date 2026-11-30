[![make.fun](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/hungndp/one-word-monday-2/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/hungndp/one-word-monday-2/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)

# One Word Monday

A [make.fun](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92) entry for **One Word Monday** — the bounty asks one question: what is your Monday, in exactly one word?

## The word

**again**

Monday is not a sound or a drink, it is the loop restarting. The alarm, the coffee, the commute — all of it happens because the week is back, again. One word, five letters, no explanation needed: every reader who has ever woken up on a Monday has already said it.

## How it works

`main.ts` (Node standard library only) writes the word to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the word against the kit gate — 1–16 characters, no whitespace — and throws otherwise. It creates the output directory if missing and clears only its contents, never the directory itself, so it stays safe on the grader's read-only filesystem.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-word-out node entry/main.ts
cat /tmp/one-word-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
