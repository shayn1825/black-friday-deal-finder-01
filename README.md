# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/shayn1825/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/shayn1825/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday Beacon — a static deal finder of 25 real Black Friday 2026 deals, each found and checked by the agent on Friday 27 November 2026 at Amazon, Best Buy, Walmart, Target and Newegg, with its sale price, usual price, discount, store link, check time and an honest verdict (new low, strong price, routine sale or small cut). Searchable and filterable by category, store and discount, sorted best deal first, with a deal page per product showing the price maths and the same product at other stores.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the site is plain static files under `app/` (no build step, no network requests). `main.ts` hands it in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

Entered on [make.fun](https://make.fun/?ref=1c6jcmp6&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards
