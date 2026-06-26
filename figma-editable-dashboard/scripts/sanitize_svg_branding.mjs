#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [input, output, ...args] = process.argv.slice(2);

if (!input || !output) {
  console.error("Usage: node sanitize_svg_branding.mjs input.svg output.svg [--replace old=new ...]");
  process.exit(1);
}

let svg = readFileSync(input, "utf8");

// Remove embedded raster logos or avatars so public samples stay client-safe.
svg = svg.replace(/<image\b[^>]*\/>/g, "");

const replacements = [
  [/Updated dashboard style - active comments addressed/g, "Editable dashboard sample - sanitized"],
  [
    /Editable Figma frames with neutral placeholders, aligned vertical status dots, graph-specific bar widths, logo, headings, and cursor states\./g,
    "Editable Figma frames with neutral placeholders, aligned status dots, graph-specific bars, headings, and cursor states.",
  ],
];

for (let i = 0; i < args.length; i += 1) {
  if (args[i] !== "--replace" || !args[i + 1]) continue;
  const pair = args[i + 1];
  const eq = pair.indexOf("=");
  if (eq <= 0) continue;
  const from = pair.slice(0, eq);
  const to = pair.slice(eq + 1);
  replacements.push([new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), to]);
  i += 1;
}

for (const [pattern, value] of replacements) {
  svg = svg.replace(pattern, value);
}

// Replace the removed top-bar logo image with a generic vector wordmark.
const topbarNeedle = /(<g id="Topbar">[\s\S]*?<line[^>]*stroke="#E5E7EB"[^>]*\/>\n)/g;
let wordmarkCount = 0;
svg = svg.replace(topbarNeedle, (match) => {
  wordmarkCount += 1;
  return `${match}<g id="Sanitized_wordmark_${wordmarkCount}">
<rect x="212" y="16" width="30" height="30" rx="9" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2"/>
<circle cx="227" cy="31" r="7" fill="#F59E0B" opacity="0.16"/>
<text x="252" y="38" fill="#111827" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="760" letter-spacing="0">ProductOps</text>
</g>
`;
});

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, svg);
console.log(`Wrote sanitized SVG: ${output}`);
