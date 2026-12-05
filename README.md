# The World in One Day — Saturday 5 December 2026 (version 2)

An entry for the [make.fun](https://make.fun/bounty/news-image-20261205) bounty **news-image-20261205**: sum up 5 December 2026's world news in a single 1024×1024 image. This is a rebuilt version of the earlier entry: it studies the day's top-ranked entries and reproduces what makes them work — fewer, larger stories, a numbers strip, a UTC timeline and a strict date check — in an original poster with our own words and drawings.

[![news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/jztjxxxx/world-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/jztjxxxx/world-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

## What's in the image

One newspaper-style front page carrying **30 stories from 6 continents**, all happened or first reported on Saturday 5 December 2026:

- 13 illustrated, numbered story cards — an overnight missile barrage on Kyiv and the Kaniv dam; militants storming the Reko Diq copper-gold mine in Pakistan; Gambia voting on a third term for President Barrow; a tunnel truck fire killing 26 in Fujian; floods swamping 12 Gaza displacement camps; a US F-16 lost off Iran; the Fort Hood firing squad; the 24th Doha Forum; SpiceJet suspending flights for six days; Sydney at 40°C under total fire bans; Bitcoin slipping below $50,000; a blast killing five at Russia's Sarov nuclear centre; record power demand straining Argentina's grid
- a "Saturday in Numbers" strip (148 drones and cruise missiles, 950 evacuated, 1.15M voters, 26 dead, 12 camps flooded, 6,750 Doha delegates), a UTC timeline of the day, a world map whose numbered pins match the story cards, and 17 numbered one-line briefs
- a DATE CHECK box listing the older stories deliberately left out (Cuba leaflet plane, the US jobs report, Bolton's sentencing, the Papua toll, the Waltz appointment, Nvidia's delay notice — all 4 Dec; the Türkiye quake and Kyiv mall strike — 3 Dec; Michael Caine's death — 1 Dec)
- the page was drawn with wires read up to 12:40 UTC

Every illustration is an original flat drawing written as inline SVG in `poster.html` — no photographs and no AI-generated imagery. No headline, image or text is copied from any other entry.

## How it works

- `poster.html` is the whole front page (HTML + CSS + inline SVG art), drawn to be legible at 1024×1024 and at thumbnail size.
- `render.mjs` opens it in headless Chromium (Playwright) and screenshots it to `entry.png` (1024×1024 PNG, byte-identical on every run).
- `main.ts` (Node 22, standard library only, no network) copies `entry.png` to the output directory.

## Reproduce

```sh
node render.mjs        # writes entry.png (1024x1024)
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png
```
