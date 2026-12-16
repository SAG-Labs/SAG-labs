# SAG Labs websites

Two static websites, plain HTML and CSS with one small script:

| Folder | Goes live at | What it is |
| --- | --- | --- |
| `sites/saglabs.dev/` | https://saglabs.dev | The SAG Labs home page: Antinfo and Rust Engine |
| `sites/antinfo.saglabs.dev/` | https://antinfo.saglabs.dev | Antinfo's page, built from the advert page |

The `sites/` folders are what gets published, exactly as they are. There's no build step on the
host. How to publish them and point the domains: [DEPLOY.md](DEPLOY.md).

## Rules these pages keep

- **No outside requests.** No analytics, no cookies, no fonts or scripts from other sites. The
  font (Instrument Sans) is served from each site's own `fonts/` folder, and `_headers` tells
  browsers to refuse anything from another address.
- **No link to the Antinfo or Rust-Engine repositories or their releases.** Both are private.
  Antinfo is "Coming soon for Mac" until there's a public download.
- **No feature count**, and the AI wording "100% private, on-device AI." is kept exactly as it is
  in the app.
- No email addresses or tokens on the pages.

## Changing a page

Edit the templates in `source/`, then rebuild both sites:

```sh
node source/build.mjs
```

- `source/antinfo/index.tpl.html` and `source/saglabs/index.tpl.html` are the two home pages;
  each folder also has its 404 page, icons, link-preview picture (`og.png`) and `_headers`.
- `source/shared/` holds what both sites use: the drawn Antinfo window (`window.html` and
  `window.css`), the clock script (`site.js`), the Antinfo logo and the fonts.
- `{{i:name}}` in a template is a [Lucide](https://lucide.dev) line icon. To use a new one, see
  the note at the top of `source/tools/add-icons.mjs`.

Commit the rebuilt `sites/` folders along with the templates.

## Credits

- Instrument Sans, by the Instrument Sans Project Authors, SIL Open Font License 1.1
  (`fonts/OFL.txt` in each site).
- Line icons from Lucide, ISC license (`source/LUCIDE-LICENSE.txt`).
- The SAG Labs mark (`sag-labs.svg`) is traced from the one in the Antinfo logo.

© 2026 SAG Labs.
