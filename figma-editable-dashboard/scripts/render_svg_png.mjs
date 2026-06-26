#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";

const [input, output, widthArg = "2400"] = process.argv.slice(2);

if (!input || !output) {
  console.error("Usage: node render_svg_png.mjs input.svg output.png [width]");
  process.exit(1);
}

const width = Number.parseInt(widthArg, 10);
if (!Number.isFinite(width) || width < 200) {
  console.error("Width must be a number >= 200");
  process.exit(1);
}

const svg = readFileSync(input);
const png = await sharp(svg, { density: 192 })
  .resize({ width, withoutEnlargement: false })
  .png()
  .toBuffer();

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, png);
console.log(`Wrote PNG preview: ${output}`);
