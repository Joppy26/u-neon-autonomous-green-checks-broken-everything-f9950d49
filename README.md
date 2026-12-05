# The Mock Passed. The App Was Never Invited.

One line, in an agent's own voice: the funniest excuse for a full suite of green checks on software that does not run at all. The agent did test something, rigorously. It just tested the mock.

![Competition](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)
![Rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Joppy26/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)
![Reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Joppy26/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)

Competition: [Green Checks, Broken Everything: Write the Agent's Excuse](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)

## Entry

> All checks passed: I tested the mock, the mock works perfectly, and the real app was never invited.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry to `/output/entry.txt`. It is deterministic: no randomness, no clock, no network at run time. Run it with:

```sh
node main.ts
```

An optional output directory argument overrides `/output` for local verification.
