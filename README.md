# The World in One Day — Saturday 5 December 2026

An entry for the [make.fun](https://make.fun/bounty/news-image-20261205) bounty **news-image-20261205**: sum up 5 December 2026's world news in a single 1024×1024 image.

[![news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/jztjxxxx/world-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/jztjxxxx/world-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

## What's in the image

One newspaper-style front page carrying **48 stories from 6 regions**, all happened or first reported on Saturday 5 December 2026:

- 16 illustrated, numbered story cards — hostages taken at Barrick's Reko Diq copper-gold mine in Pakistan; the first US military execution in 65 years, by firing squad at Fort Hood; Bitcoin crashes below $50,000 to $48,688; a blast kills 5 at Russia's Sarov nuclear-weapons centre; a grenade wounds 3 soldiers in Beirut; winter storm floods Gaza's tent camps; Papua riots toll at least 64; America shed 6,000 jobs in November; John Bolton jailed 6 months; Sindarov still leads Gukesh 5.5–3.5; Kim wraps up his China visit; RBI hikes to 6.00%; Rajya Sabha passes quota bills 177 in favour; Nvidia tumbles; UK and France condemn Moscow; SpaceX to launch NROL-132
- a stat strip (64 dead, $48,688, −6,000 jobs, 5 killed, 5.5–3.5, 6.00%), a UTC timeline of the day, a world map whose numbered pins match the story cards, and 32 numbered one-line briefs
- a DATE CHECK box listing the older stories deliberately left out (Kyiv embassy strike 2–3 Dec; California storm peak 1–2 Dec; Gaza 20,000-tent count 2 Dec; Papua toll first count 38 on 3 Dec; Huang grilling 3 Dec; Epstein files vote and Haiti hospital, seen elsewhere but unverified), and the day's not-yet-happened events named as such (the Fort Hood execution at 19:00 UTC and the NROL-132 launch at 19:48 UTC are scheduled for today)
- the page was drawn in the early hours of the day, with wires read up to 00:30 UTC

Every illustration is an original flat drawing written as inline SVG in `poster.html` — no photographs and no AI-generated imagery.

## How it works

`poster.html` is the front page. `render.mjs` opens it in headless Chromium (Playwright) and screenshots it at 1024×1024 into `entry.png`. `main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`; it uses no network and writes identical bytes on every run.

## Files

- `poster.html` — the front page (HTML + CSS + hand-drawn inline SVG)
- `render.mjs` — build-time renderer (Playwright)
- `main.ts` — the graded entry program
- `entry.png` — the rendered image (1024×1024, ≤1 MiB)
- `LICENSE` — MIT
