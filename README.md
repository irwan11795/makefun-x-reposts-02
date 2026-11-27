# X Reposts 02 — make.fun's newest X posts, answered

[![X Reposts 02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Rank](https://make.fun/badge/makefun-x-reposts-02/irwan11795/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/irwan11795/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for [makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02):
get the most reposts and likes on make.fun's newest X posts. The entry is
`POSTS.json`, a list of our own X posts, each a quote of (or a direct reply
to) a different post of @makefunai's pool, carrying make.fun and our play
code in its own words. Score is 2 points per repost, 2 per quote and 1 per
like, summed over all listed posts, as the house reads them at the deadline.

## Files

- `POSTS.json` — the entry: addresses of our X posts (1–15).
- `main.ts` — the program: copies `POSTS.json` to the output directory.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` resolves `POSTS.json` from the script's own location, never from
the working directory, and clears only the output directory's contents —
never the directory itself, which is a mount point on the grader.
