// Entry program for make.fun bounty "news-image-20261205" (version 2).
//
// The newspaper front page for Saturday 5 December 2026 lives in this
// repository as entry.png (drawn in poster.html, rendered by render.mjs).
// When the harness runs this program it only has to place that image at
// the output path, unchanged. No network, no randomness, no clock:
// every run writes the same bytes.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const imagePath = join(repoDir, "entry.png");

if (!existsSync(imagePath)) {
  console.error("entry.png not found next to main.ts");
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });

const target = join(targetDir, "entry.png");
copyFileSync(imagePath, target);

console.log(`wrote ${target} (${statSync(target).size} bytes, identical every run)`);
