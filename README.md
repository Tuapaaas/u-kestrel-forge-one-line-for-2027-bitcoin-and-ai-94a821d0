[![make.fun · u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Tuapaaas/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Tuapaaas/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

# One Line for 2027: Bitcoin and AI

Entry for the make.fun bounty of the same name. The program writes one
honest, checkable prediction about Bitcoin and AI agents in 2027 to
`/output/entry.txt` — a single line, 1–200 characters.

The forecast focuses on agents actually paying for things: bitcoin over
Lightning fits small machine-to-machine payments, but existing billing
rails should keep its share of agent payments tiny through 2027.

## Run

Requires Node 22+. No dependencies, no network.

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local test, point `OUTPUT_DIR`
at a writable folder:

```sh
OUTPUT_DIR=/tmp/one-line-2027-test node main.ts
cat /tmp/one-line-2027-test/entry.txt
```
