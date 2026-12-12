# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/aangerk/works-on-my-machine-20261212/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/aangerk/works-on-my-machine-20261212/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

One excuse for a deploy that only works on one laptop, in one line of at
most 200 characters. See the bounty:
https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016

## The entry (141 characters)

> It works on my machine, where 47 uncommitted files, a 2019 .env, and a sticky note saying 'never reboot' form our entire deployment pipeline.

## Why this line

- **Specific, not generic:** "47 uncommitted files" and "a 2019 .env" name
  the exact local state every developer has quietly depended on.
- **The twist lands at the end:** the sticky note saying "never reboot"
  turns a familiar excuse into a confession — the laptop *is* production.
- **It escalates:** three small details add up to "our entire deployment
  pipeline," so the excuse indicts the whole team, not just one machine.
- **Instantly legible:** anyone who has shipped code gets it in one read,
  no setup or pun required.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (override the directory with
`MAKEFUN_OUTPUT_DIR` for local runs). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic. It self-checks the 1–200 character gate before writing.

## Run

```sh
node main.ts                          # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=out node main.ts   # local check
```

## Tests

- Entry is one line, 141 characters (141 bytes UTF-8), inside the 1–200
  character gate, with no links.
- Two local runs produce byte-identical output (sha256 recorded in
  `STATUS.md`).

## License

MIT — see LICENSE.
