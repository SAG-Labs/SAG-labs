// Builds both websites into ../sites/<domain>/ from the templates here.
//
//   node source/build.mjs
//
// A template is any *.tpl.html file. In it, {{p:file}} pastes in source/shared/<file>, and
// {{i:name}} becomes the Lucide line icon of that name, from source/icons.json. Every other
// file in a site's folder, and the shared fonts, script and logo, are copied as they are.
// To add an icon, run tools/add-icons.mjs (see the note at its top).
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const ICONS = JSON.parse(readFileSync(join(here, 'icons.json'), 'utf8'));
const SHARED = ['site.js', 'antinfo-logo.svg'];
const SITES = [
  { domain: 'antinfo.saglabs.dev', dir: 'antinfo' },
  { domain: 'saglabs.dev', dir: 'saglabs' },
];

const missing = new Set();
const icon = (name) => {
  if (!Object.hasOwn(ICONS, name)) { missing.add(name); return ''; }
  return '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'
    + ICONS[name] + '</svg>';
};
const render = (text) => text
  .replace(/\{\{p:([\w.-]+)\}\}/g, (_, f) => readFileSync(join(here, 'shared', f), 'utf8'))
  .replace(/\{\{i:([a-z0-9-]+)\}\}/g, (_, n) => icon(n));

const copyDir = (from, to) => {
  mkdirSync(to, { recursive: true });
  for (const f of readdirSync(from)) {
    if (statSync(join(from, f)).isDirectory()) copyDir(join(from, f), join(to, f));
    else copyFileSync(join(from, f), join(to, f));
  }
};

for (const site of SITES) {
  const src = join(here, site.dir);
  const out = join(root, 'sites', site.domain);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(src)) {
    if (f.endsWith('.tpl.html')) writeFileSync(join(out, f.replace('.tpl.html', '.html')), render(readFileSync(join(src, f), 'utf8')));
    else if (statSync(join(src, f)).isDirectory()) copyDir(join(src, f), join(out, f));
    else copyFileSync(join(src, f), join(out, f));
  }
  for (const f of SHARED) copyFileSync(join(here, 'shared', f), join(out, f));
  copyDir(join(here, 'shared', 'fonts'), join(out, 'fonts'));
  console.log('built', site.domain);
}
if (missing.size) {
  console.error('Icons missing from source/icons.json:', [...missing].join(', '));
  process.exit(1);
}
