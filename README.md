# One-Line Tech Roast

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/ZhangHaozhi001/one-line-tech-roast/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/ZhangHaozhi001/one-line-tech-roast/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

This repository holds a tiny single-purpose program written for the make.fun **One-Line Tech Roast** competition: it emits exactly one carefully crafted sentence as its entry.

## The Entry

> The AI passed the bar exam, the medical boards, and the Turing test, but it still counts fingers like a toddler at a magic show.

The joke lands on a familiar contrast. Modern models can clear professional exams that take humans years to prepare for, yet the classic image-generation giveaway — an extra finger here, a missing one there — still betrays them in the simplest possible way.

## How It Works

The program stores the sentence in a constant, checks it before doing anything else, and then writes it to `/output/entry.txt` with a single trailing newline.

Validation rejects an entry that:

- contains a line break or carriage return, because the entry must stay on one line;
- is empty or longer than 160 characters;
- uses any character outside printable ASCII (0x20–0x7E).

If a check fails, the program prints the reason to stderr and exits with a non-zero status instead of writing a bad file.

## Running It

You need Node.js 22 or newer. From the repository root, run:

```sh
node main.ts
```

Node 22 can execute this TypeScript file directly, so there is no build step and no dependency to install. On success the program creates `/output/` if needed and writes the entry file there.

## License

MIT — see the [LICENSE](LICENSE) file for the full text.
