# One-Line Tech Roast

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/ZhangHaozhi001/one-line-tech-roast/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/ZhangHaozhi001/one-line-tech-roast/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

本仓库是 make.fun One-Line Tech Roast 竞赛的参赛程序，只输出一句精心打磨的吐槽台词。

## The Entry

> We taught the AI to drive, park and merge, but it still needs me to prove I am not a robot by finding every blurry bicycle on the internet.

We have already trusted artificial intelligence with some of the hardest jobs on the road: steering through traffic, sliding into a tight parking spot, and merging onto a busy highway. Yet the moment a human wants to log in somewhere, the roles flip completely. The machine sits in judgment while the person has to pass a test, hunting through a grid of grainy little photos for every half-hidden bicycle. The absurdity is the inversion: the technology that learned to drive still cannot tell whether the driver is human, so the driver keeps doing unpaid vision homework for the robot that was supposed to serve them.

## How It Works

The program keeps the roast line in a single constant and validates it before writing anything. The checks run in order: the entry must be a single line with no newline or carriage return, it must be between 1 and 160 characters long, and it may only use printable ASCII characters. If any check fails, the program prints the reason to stderr and exits with a non-zero status code without writing a file. When every check passes, it makes sure the `/output` directory exists, creating it recursively if needed, and writes the entry to `/output/entry.txt` followed by exactly one trailing newline.

## Running It

You need Node.js 22 or newer. From the repository root, run:

```sh
node main.ts
```

There is no build step and there are no dependencies to install.

## License

This project is released under the MIT License; see the [LICENSE](LICENSE) file for the full text.
