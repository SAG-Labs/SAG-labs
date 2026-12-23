// Builds both websites from the templates here:
//
//   node source/build.mjs [path for antinfo.saglabs.dev]
//
// saglabs.dev is built into docs/ in this repository, which GitHub Pages publishes.
// antinfo.saglabs.dev is built into build/antinfo.saglabs.dev/ (not committed), or into the path
// given, such as ../Antinfo-web/docs, the docs/ folder of the SAG-Labs/Antinfo-web
// repository, which GitHub Pages publishes.
//
// A template is any *.tpl.html file. In it, {{p:file}} pastes in source/shared/<file>, and
// {{i:name}} becomes the Lucide line icon of that name, from source/icons.json. Every other
// file in a site's folder, and the shared fonts, script and logo, are copied as they are.
// To add an icon, run tools/add-icons.mjs (see the note at its top).
//
// The email form on Antinfo's site needs the username of the Buttondown account that sends the
// emails, in source/waitlist.json. {{v:buttondown}} becomes that username. While it's empty,
// {{if:waitlist}} blocks are left out (their {{else}} part is used instead), so the site is never
// published with a form that goes nowhere.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const ICONS = JSON.parse(readFileSync(join(here, 'icons.json'), 'utf8'));
const BUTTONDOWN = JSON.parse(readFileSync(join(here, 'waitlist.json'), 'utf8')).buttondownUsername;
if (!/^[\w-]*$/.test(BUTTONDOWN)) {
  console.error('source/waitlist.json: write only the Buttondown username, not an address or a link.');
  process.exit(1);
}
const SHARED = ['site.js', 'support.js', 'antinfo-logo.svg'];
const SITES = [
  { domain: 'antinfo.saglabs.dev', dir: 'antinfo', out: process.argv[2] || join(root, 'build', 'antinfo.saglabs.dev') },
  { domain: 'saglabs.dev', dir: 'saglabs', out: join(root, 'docs') },
];

const missing = new Set();
const icon = (name) => {
  if (!Object.hasOwn(ICONS, name)) { missing.add(name); return ''; }
  return '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'
    + ICONS[name] + '</svg>';
};
const render = (text) => text
  .replace(/\{\{if:waitlist\}\}([\s\S]*?)(?:\{\{else\}\}([\s\S]*?))?\{\{end\}\}/g, (_, yes, no = '') => (BUTTONDOWN ? yes : no))
  .replace(/\{\{v:buttondown\}\}/g, BUTTONDOWN)
  .replace(/\{\{p:([\w.-]+)\}\}/g, (_, f) => readFileSync(join(here, 'shared', f), 'utf8'))
  .replace(/\{\{i:([a-z0-9-]+)\}\}/g, (_, n) => icon(n));

const copyDir = (from, to) => {
  mkdirSync(to, { recursive: true });
  for (const f of readdirSync(from)) {
    if (statSync(join(from, f)).isDirectory()) copyDir(join(from, f), join(to, f));
    else copyFileSync(join(from, f), join(to, f));
  }
};

// Renders every template in a site's folder and its subfolders (such as support/), and copies
// everything else.
const buildDir = (from, to) => {
  mkdirSync(to, { recursive: true });
  for (const f of readdirSync(from)) {
    if (f.endsWith('.tpl.html')) writeFileSync(join(to, f.replace('.tpl.html', '.html')), render(readFileSync(join(from, f), 'utf8')));
    else if (statSync(join(from, f)).isDirectory()) buildDir(join(from, f), join(to, f));
    else copyFileSync(join(from, f), join(to, f));
  }
};

for (const site of SITES) {
  const src = join(here, site.dir);
  const out = site.out;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  buildDir(src, out);
  for (const f of SHARED) copyFileSync(join(here, 'shared', f), join(out, f));
  copyDir(join(here, 'shared', 'fonts'), join(out, 'fonts'));
  console.log('built', site.domain, 'into', out);
}
if (missing.size) {
  console.error('Icons missing from source/icons.json:', [...missing].join(', '));
  process.exit(1);
}
