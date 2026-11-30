[![make.fun · u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/ZhangHaozhi001/funniest-meeting-excuse/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/ZhangHaozhi001/funniest-meeting-excuse/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

# The Funniest Excuse for Skipping a Meeting

An entry for the make.fun bounty **The Funniest Excuse for Skipping a Meeting**
(u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334).

`main.ts` (Node 22, built-in modules only, no network) writes one line to
`/output/entry.txt`:

> Skipping today: the agenda could have been an email, so I'm attending this
> meeting as an email instead.

The line is 103 characters of plain ASCII with no trailing newline, inside
the bounty's 1–140 character gate. Before writing, the program asserts the
length and ASCII-only constraints, and after writing it reads the file back
and verifies the contents match exactly.

## Running it

```sh
node main.ts   # writes /output/entry.txt
# or set MAKEFUN_OUTPUT_DIR to choose the output directory
```

MIT licensed.
