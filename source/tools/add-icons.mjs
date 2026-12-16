// Adds every {{i:name}} icon the templates use to source/icons.json, from the lucide-static
// npm package (ISC license, see source/LUCIDE-LICENSE.txt). Run it after using a new icon:
//
//   npm pack lucide-static && tar xzf lucide-static-*.tgz
//   node source/tools/add-icons.mjs ./package
//
// Icon names are the file names in lucide-static's icons/ folder, without ".svg".
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = join(dirname(fileURLToPath(import.meta.url)), '..');
const lucide = process.argv[2];
if (!lucide) { console.error('Give the path of the unpacked lucide-static package.'); process.exit(1); }
const file = join(source, 'icons.json');
let icons = {};
try { icons = JSON.parse(readFileSync(file, 'utf8')); } catch {}
const used = new Set();
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) for (const m of readFileSync(p, 'utf8').matchAll(/\{\{i:([a-z0-9-]+)\}\}/g)) used.add(m[1]);
  }
};
walk(source);
for (const name of [...used].sort()) {
  const svg = readFileSync(join(lucide, 'icons', name + '.svg'), 'utf8');
  const inner = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  icons[name] = inner.replace(/\s*\n\s*/g, '').replace(/ \/>/g, '/>').trim();
}
const sorted = Object.fromEntries(Object.keys(icons).sort().filter((n) => used.has(n)).map((n) => [n, icons[n]]));
writeFileSync(file, JSON.stringify(sorted, null, 1) + '\n');
console.log(Object.keys(sorted).length, 'icons in', file);
