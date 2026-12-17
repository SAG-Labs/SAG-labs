# Putting the websites online

Both sites are hosted free by **GitHub Pages**, one repository each, under SAG-Labs:

| Repository | Website | Folder GitHub publishes |
| --- | --- | --- |
| `SAG-Labs/saglabs.dev` (this one) | https://saglabs.dev | `docs/` |
| `SAG-Labs/antinfo.saglabs.dev` | https://antinfo.saglabs.dev | `docs/` |

The repositories are public, because GitHub Pages needs that on SAG-Labs' free plan. They only
hold the websites, which anyone can already read in their browser. Antinfo's own code stays in its
private repository.

`saglabs.dev` stays registered at **Namecheap** and keeps using Namecheap's DNS. You only add a
few records there.

## 1. Turn on GitHub Pages (once per repository)

In each repository on GitHub:

1. Open **Settings** > **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, the branch to
   `main` and the folder to `/docs`, and click **Save**.
3. Under **Custom domain**, type `saglabs.dev` (or `antinfo.saglabs.dev` in the other repository)
   and click **Save**. GitHub says the DNS check failed until part 2 is done; that's expected.

Do this before part 2: GitHub asks for the domain first, so nobody else can claim it in between.

Optional, but GitHub recommends it: in **SAG-Labs' organization settings** > **Pages**, click
**Add a domain**, type `saglabs.dev`, and add the TXT record it shows in Namecheap (same place as
part 2). That stops anyone else's GitHub site from ever using your domain.

## 2. Point the domain at GitHub, in Namecheap

1. Sign in at https://www.namecheap.com, open **Domain List**, and click **Manage** next to
   `saglabs.dev`. Leave **Nameservers** on **Namecheap BasicDNS**.
2. Open the **Advanced DNS** tab. Under **Host records**, delete the records for `@` and `www`
   that are already there: the **URL Redirect** record (to `http://www.saglabs.dev/`) and any
   parking-page record. They'd clash with the new ones.
3. Click **Add New Record** for each row below. Leave TTL on **Automatic**.

   | Type | Host | Value |
   | --- | --- | --- |
   | A Record | `@` | `185.199.108.153` |
   | A Record | `@` | `185.199.109.153` |
   | A Record | `@` | `185.199.110.153` |
   | A Record | `@` | `185.199.111.153` |
   | CNAME Record | `www` | `sag-labs.github.io` |
   | CNAME Record | `antinfo` | `sag-labs.github.io` |

   Optional, for visitors on IPv6: four **AAAA Record** rows for host `@`, with values
   `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`.

4. Click **Save All Changes**.

## 3. Make support@saglabs.dev reach you

Both sites' **Support** pages send messages to `support@saglabs.dev`. Namecheap forwards that
address to your own inbox for free, so your personal address never appears on the sites.

1. In Namecheap, on the **Advanced DNS** tab, find **Mail Settings** and choose **Email
   Forwarding**. Click **Save All Changes**. (This adds the mail records; it doesn't touch the
   website records from part 2.)
2. On the **Domain** tab, find **Redirect Email** and click **Add Forwarder**. Type `support` as
   the **Alias**, your own email address as **Forward to**, and click the green checkmark.
3. After about an hour, test it: send an email to `support@saglabs.dev` from a different
   address than the one it forwards to, and check it arrives.

When you reply, the person sees the address you reply from. To reply as `support@saglabs.dev`
instead, add it in your email app's "Send mail as" (in Gmail: **Settings** > **Accounts and
Import** > **Send mail as**).

## 4. Turn on HTTPS

Within about half an hour, each repository's **Settings** > **Pages** shows that the DNS check
passed. GitHub then gets a certificate for the domain by itself, which can take up to a day. When
the **Enforce HTTPS** box can be ticked, tick it. Addresses ending in `.dev` only ever open over
HTTPS, so the sites appear once the certificate is ready.

`www.saglabs.dev` then goes to `saglabs.dev` by itself.

## Changing the sites later

The templates for both sites are in this repository (see [README.md](README.md)). After
`node source/build.mjs ../antinfo.saglabs.dev/docs`, commit `docs/` here and `docs/` in the
antinfo.saglabs.dev repository. GitHub publishes each push to `main` within a minute or two.

The companies' own guides, in case their menus have moved:
[GitHub: custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site),
[Namecheap: pointing a domain to GitHub Pages](https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-to-set-up-a-custom-domain-for-your-website/),
[Namecheap: free email forwarding](https://www.namecheap.com/support/knowledgebase/article.aspx/308/2214/how-to-set-up-free-email-forwarding/).
