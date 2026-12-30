# saglabs.dev

The SAG Labs website, https://saglabs.dev, and the templates for Antinfo's website,
https://antinfo.saglabs.dev. Plain HTML and CSS with one small script.

| Folder | What it is |
| --- | --- |
| `docs/` | The saglabs.dev website, exactly as GitHub Pages publishes it |
| `source/` | The templates for both websites, and the script that builds them |

antinfo.saglabs.dev is published from its own repository,
[SAG-Labs/Antinfo-web](https://github.com/SAG-Labs/Antinfo-web), because GitHub
Pages gives each repository one address. Its pages are built from the templates here. How the
domains are set up: [DEPLOY.md](DEPLOY.md).

## Rules these pages keep

- **No outside requests.** No analytics, no cookies, no fonts or scripts from other sites. The
  font (Instrument Sans) is served from each site's own `fonts/` folder, and each page tells the
  browser to refuse anything from another address.
- **No email form yet.** The templates still hold one written for Buttondown, which is switched off
  and won't be used. When a form goes live, its page's `form-action` rule allows the one service it
  posts to and nothing else, it has no script and no frame, and the privacy note under it and the
  "Does this website collect anything about me?" answer say what it does.
- **Say only what the current Antinfo does.** Check each claim against the code before it goes on a
  page, and say when something is off until you turn it on.
- **No link to the Antinfo or Rust-Engine repositories or their releases.** Both are private.
  Antinfo is "Coming soon for Mac" until there's a public download.
- **No feature count**, and the AI wording "100% private, on-device AI." is kept exactly as it is
  in the app.
- The only email address on the pages is `support@saglabs.dev`, which Namecheap forwards. No
  tokens, and nothing secret in this repository: it's public.
- **Support pages work without a server.** The form at `/support/` puts the message together and
  opens it in the visitor's own email app (`source/shared/support.js`), with the address and the
  message to copy for people who use webmail.

## Changing a page

Edit the templates in `source/`, then build both sites. With the Antinfo-web repository
next to this one:

```sh
node source/build.mjs ../Antinfo-web/docs
```

Then commit `docs/` in both repositories. Without the path, Antinfo's site is built into
`build/antinfo.saglabs.dev/`, which isn't committed.

- `source/antinfo/index.tpl.html` and `source/saglabs/index.tpl.html` are the two home pages;
  each folder also has its 404 page, icons, link-preview picture (`og.png`) and `CNAME` file.
- `source/antinfo/feed.xml` is the announcements feed, and the Announcements page (`/news/`) is
  built from it. The note at its top says how to add one. `feed.css` gives the feed the site's look
  when someone opens it in a browser (CSS, because browsers are dropping XSLT). The pages link to
  `/news/`, never to the feed itself.
- `source/antinfo/thanks/` is the page people will land on after they press Subscribe, once there is a
  form. It asks them to open the confirmation email. Search engines are told to leave it out.
- `source/waitlist.json` switches the email form on. While it's empty, as now, the site is built with
  the feed and without the form. Never put a password or an API key there.
- `source/shared/` holds what both sites use: the drawn Antinfo window (`window.html` and
  `window.css`), the clock script (`site.js`), the Antinfo logo and the fonts.
- `{{i:name}}` in a template is a [Lucide](https://lucide.dev) line icon. To use a new one, see
  the note at the top of `source/tools/add-icons.mjs`.

## Credits

- Instrument Sans, by the Instrument Sans Project Authors, SIL Open Font License 1.1
  (`fonts/OFL.txt` in each site).
- Line icons from Lucide, ISC license (`source/LUCIDE-LICENSE.txt`).
- The SAG Labs mark (`sag-labs.svg`) is traced from the one in the Antinfo logo.

© 2026 SAG Labs.
