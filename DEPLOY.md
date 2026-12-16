# Putting the websites online

The host is **Cloudflare Pages**: free, HTTPS included, and it can publish from a private GitHub
repository, so nothing has to be made public. It takes about 15 minutes, plus however long your
domain registrar takes to switch nameservers.

You need a Cloudflare account (free) and access to the place where you bought `saglabs.dev`.

## 1. Move saglabs.dev's DNS to Cloudflare

Cloudflare can only serve the bare `saglabs.dev` (without `www.` or `antinfo.`) when it runs the
domain's DNS. Skip this part if you bought the domain from Cloudflare.

1. Go to https://dash.cloudflare.com and sign in, or create a free account.
2. Click **Add a domain** (or **Onboard a domain**), type `saglabs.dev`, and click **Continue**.
3. Pick the **Free** plan.
4. Cloudflare copies the domain's existing DNS records. If you use the domain for email, check
   the `MX` records are in the list, then click **Continue**.
5. Cloudflare shows two nameservers, such as `ada.ns.cloudflare.com`. Keep this tab open.
6. In another tab, sign in where you bought `saglabs.dev`, open the domain's **Nameservers**
   setting, choose custom nameservers, and paste in Cloudflare's two in place of the old ones.
   Save.
7. Back in Cloudflare, click **Check nameservers**. Cloudflare emails you when the domain is
   **Active**. That's often a few minutes, and can take up to a day.

## 2. Create the two sites

Do this twice, once for each site.

1. In the Cloudflare dashboard, open **Workers & Pages**.
2. Click **Create application**, choose the **Pages** tab, then **Connect to Git**.
3. Sign in with GitHub. When GitHub asks where to install Cloudflare Pages, pick **SAG-Labs**,
   choose **Only select repositories**, select `saglabs-websites`, and click **Install &
   Authorize**. (Only the first time.)
4. Pick `saglabs-websites` and click **Begin setup**.
5. Fill in the settings from the table below and leave everything else as it is:

   | Setting | First site | Second site |
   | --- | --- | --- |
   | Project name | `saglabs` | `antinfo` |
   | Production branch | `main` | `main` |
   | Framework preset | None | None |
   | Build command | *(leave empty)* | *(leave empty)* |
   | Build output directory | `sites/saglabs.dev` | `sites/antinfo.saglabs.dev` |

6. Click **Save and Deploy**. After a minute it shows a test address ending in `.pages.dev`.
   Open it to check the page.

From now on, each change merged into `main` publishes both sites again by itself.

## 3. Point the domains at them

Once `saglabs.dev` shows as **Active** in Cloudflare:

1. **Workers & Pages** > **saglabs** > **Custom domains** > **Set up a custom domain**. Type
   `saglabs.dev`, click **Continue**, then **Activate domain**.
2. Optional: do the same with `www.saglabs.dev`, so the `www.` address works too.
3. **Workers & Pages** > **antinfo** > **Custom domains** > **Set up a custom domain**. Type
   `antinfo.saglabs.dev`, click **Continue**, then **Activate domain**.

Cloudflare adds the DNS records and the HTTPS certificates itself. After a few minutes,
https://saglabs.dev and https://antinfo.saglabs.dev open the new pages.

Leave **Web Analytics** off in the projects' settings, so visitors aren't counted or tracked.

## Without the GitHub repository

If you'd rather not connect GitHub: in **Workers & Pages**, click **Create application** >
**Get started** > **Drag and drop your files**, give the project the same name as above, and drop
in the folder `sites/saglabs.dev` (or `sites/antinfo.saglabs.dev`), then **Deploy site**. Part 3
is the same. Each later change means opening the project, clicking **Create a new deployment**
and dropping in the folder again.

## Other hosts

Any static host works: publish each `sites/` folder as it is. GitHub Pages would need the
repository to be public on SAG-Labs' plan, which is why Cloudflare Pages is the suggestion here.
The `_headers` file only works on Cloudflare Pages and Netlify; elsewhere the pages still make no
outside requests, they just lack that extra safety net.

Cloudflare's own guides, in case its menus have moved:
[Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/),
[custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) and
[drag and drop](https://developers.cloudflare.com/pages/get-started/direct-upload/).
