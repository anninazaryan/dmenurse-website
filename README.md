# dmenurse.com

Website for **DME Nurse**, nurse observers who attend defense medical exams (DMEs, also called IMEs) with the plaintiff in personal injury cases.

Plain HTML and CSS, no build step and no dependencies. Any static host can serve this folder as-is.

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `request.html` | "Request an observer" form. It opens the visitor's email app with the details filled in, so no server is needed. |
| `404.html` | Page-not-found |
| `assets/styles.css` | All styling. Colors and fonts are set at the top. |
| `assets/site.js` | Mobile menu and the email-compose form |
| `CNAME`, `.nojekyll` | Used by GitHub Pages for the custom domain |
| `robots.txt`, `sitemap.xml` | For search engines |

## Preview on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Contact details

The phone number `(818) 930-3931` and email `scheduling@dmenurse.com` appear in `index.html` and `request.html`. The form's destination address is set in the `data-to` attribute in `request.html`. Search and replace across all files to change them.

`scheduling@dmenurse.com` is an alias of the `anni@dmenurse.com` mailbox (see below). Mail sent to it bounces until the alias exists.

## Put the site live

### Option A: GitHub Pages (free if the repo is public)

GitHub Pages on a free account needs a **public** repo. A paid account works with a private repo.

1. Repo **Settings → General → Danger zone → Change visibility → Public** (skip this on a paid plan).
2. **Settings → Pages → Source: Deploy from a branch → `main` / root → Save.**
3. In **GoDaddy → My Products → dmenurse.com → DNS**:
   - Delete any existing `A` record for `@` (GoDaddy's "Parked" record) and any `CNAME` for `www`.
   - Add four `A` records, Name `@`, pointing to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add a `CNAME` record, Name `www`, Value `anninazaryan.github.io`
4. Back in **Settings → Pages**, the custom domain should show `dmenurse.com`. Once DNS checks pass, which can take up to a few hours, tick **Enforce HTTPS**.

### Option B: Netlify or Cloudflare Pages (free, works with a private repo)

Import this repo, leave the build command empty, and set the publish directory to `/`. Then add `dmenurse.com` as a custom domain and create the DNS records the host gives you in GoDaddy.

## Email: Google Workspace

One paid mailbox, `anni@dmenurse.com`, with two free aliases that deliver to the same inbox:

- `scheduling@dmenurse.com`: the address on both websites, for attorneys scheduling exams
- `ani@dmenurse.com`: catches the common misspelling of anni

**Mail to these addresses bounces until Workspace is set up.**

1. Sign up at https://workspace.google.com with domain `dmenurse.com` and username `anni`. This needs a payment method.
2. Google asks you to verify the domain. In GoDaddy DNS, add the `TXT` record Google shows you (`google-site-verification=…`) with Name `@`.
3. Add these records in GoDaddy DNS, and delete any existing `MX` records first:

   | Type | Name | Value | Priority |
   | --- | --- | --- | --- |
   | MX | `@` | `smtp.google.com` | 1 |
   | TXT | `@` | `v=spf1 include:_spf.google.com ~all` | |
   | TXT | `google._domainkey` | DKIM key from **Admin console → Apps → Google Workspace → Gmail → Authenticate email** | |
   | TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:anni@dmenurse.com` | |

4. Add the aliases: **Admin console → Directory → Users → anni → User information → Alternate email addresses (email aliases)**. Add `scheduling` and `ani`, then save. They can take up to 24 hours to start receiving mail.
5. Test: from another account, send an email to each of `anni@`, `scheduling@`, and `ani@dmenurse.com`, and confirm all three arrive.

## Before launch: details only you can confirm

The copy avoids any claim that couldn't be verified: no years of experience, certifications, testimonials, statistics, or turnaround promises. Review and fill in:

- [ ] **About you.** Name, RN license, certifications, and DME experience. Attorneys hire a person, so a short bio and photo help.
- [ ] **Service area.** Currently "Los Angeles area, throughout Southern California." Adjust to the counties you cover.
- [ ] **Services offered.** Confirm audio recording, meeting the client before the exam, and testimony availability. Remove anything you don't offer.
- [ ] **Turnaround.** Add how fast reports are delivered, if you want to commit to that.
- [ ] **Legal summary.** Have an attorney you work with read the "The law, briefly" section (CCP §§ 2032.510 and 2032.530).
- [ ] **Google Business Profile.** Create one so the business shows up in Maps and local search.
