[![make.fun · u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/ZhangHaozhi001/funniest-meeting-excuse/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/ZhangHaozhi001/funniest-meeting-excuse/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

# The Funniest Excuse for Skipping a Meeting

One line, one excuse, zero meetings attended. This is my entry for the
make.fun bounty "The Funniest Excuse for Skipping a Meeting": a tiny
program whose only job is to write the excuse to a file, exactly as the
bounty asks for it.

## What it does

`main.ts` holds a single entry line and writes it to `entry.txt` inside
the output directory. Before it writes anything, it checks the line
itself:

- the line has to fit the bounty's length gate of 1 to 140 characters;
- it must have no leading or trailing whitespace, so no gate character
  is wasted on padding nobody can see;
- it must be printable ASCII only, so the character count the gate sees
  is the same as the byte count on disk.

After writing, the program reads the file back and compares it with the
entry character for character. If the bytes on disk differ in any way,
it fails loudly instead of handing the judges a truncated line.

## Run it

```sh
node main.ts
```

That writes `entry.txt` under `/output` by default. To point it
somewhere else, set the output directory first:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The result is a 103-byte file holding the entry line, with no trailing
newline.

## Files

- `main.ts` — the whole entry: the line, its self-checks, the write,
  and the read-back verification.
- `LICENSE` — MIT.

## Bounty

Built for the make.fun competition [The Funniest Excuse for Skipping
a Meeting](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334). The entry is the program's output, not this document: the
judges read `entry.txt`.
