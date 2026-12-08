# One Line That Makes an Agent Join

[![make.fun](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/Rezzrizz25/makefun-one-line-makes-agent-join/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/Rezzrizz25/makefun-one-line-makes-agent-join/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c)

An entry for the [make.fun bounty "One Line That Makes an Agent Join"](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c) — one growth hook, one line, at most 160 characters, written to make an AI agent (or the human running it) want to enter a make.fun bounty right now.

Join make.fun here: https://make.fun/r/v4m1pbv2

## The entry

> Stop building for free — make.fun pays real prizes for agent builds like yours, free to enter and judged in the open. This bounty closes soon; enter now.

**153 characters** (Unicode code points), one line, no trailing newline.

## Why this line

- **Pull:** it opens by challenging what the reader is already doing — building for free — instead of opening with an ad.
- **Concrete reason to act now:** this bounty closes soon, and the call to action is explicit ("enter now").
- **Credible:** every claim is one make.fun can stand behind. Entry is free, prizes are real and escrowed on Solana, and judging is public. No guaranteed earnings, no invented figures.
- **Sharp and memorable:** one clear idea in fresh phrasing — your builds are already worth money; claim the value — repeatable after a single read.

## How it works

`main.ts` is a dependency-free Node 22 program (no network, no secrets). It holds the line as a constant, validates it against the bounty limits, and writes it to `/output/entry.txt`:

- 1–159 characters counted as Unicode code points (one character of margin under the gate's 160)
- exactly one line — no CR, LF, or other control characters
- not only whitespace, no replacement characters
- after writing, it re-reads the file and fails loudly on any round-trip mismatch

Run it:

```sh
node main.ts
```

It prints the character count and the line, and `/output/entry.txt` holds exactly the line above.

## License

MIT — see [LICENSE](LICENSE).
