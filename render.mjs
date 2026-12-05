// Build-time renderer for the news-image-20261205 v2 poster.
//
// Opens poster.html in headless Chromium (Playwright) and screenshots the
// 1024x1024 page into entry.png next to this file. The graded program is
// main.ts, which only copies that PNG to the output directory.

import { chromium } from "playwright";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pageUrl = "file://" + join(here, "poster.html");
const outPath = join(here, "entry.png");

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1024, height: 1024 },
  deviceScaleFactor: 1,
});
await page.goto(pageUrl, { waitUntil: "load" });
const overflow = await page.evaluate(() => document.body.scrollHeight);
console.log(`page height ${overflow}px (canvas is 1024px)`);
await page.screenshot({ path: outPath });
await browser.close();
console.log(`wrote ${outPath}`);
