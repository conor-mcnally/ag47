# Ag47

Company website for Ag47 (working name): a software studio with its own products (LifeOS, journalOS) and services for businesses (websites, apps, automation). Plain HTML, CSS and a little JavaScript, no build step.

Live at https://conor-mcnally.github.io/ag47/

- `index.html`: the page
- `styles.css`: white/silver theme. The accent is `--accent` (with `--accent-ink` and `--accent-soft`) near the top; a navy set is in the comment beside it.
- `main.js`: footer year, and the email address + copy button (put together in the browser so scrapers don't see it)
- `404.html`: page shown for any missing address
- `og.png`: preview image shown when the link is shared
- `favicon.svg`, `fonts/` (Hanken Grotesk, Inter, JetBrains Mono, with licences)
- `brand.env`: the current name, slug and address, used by `scripts/rename`

Preview locally: `python3 -m http.server 8000` here, then open http://localhost:8000. (The 404 page only looks right once published.)

Publishing: `.github/workflows/deploy.yml` publishes on every push to `main`. It leaves out `README.md`, `brand.env`, `scripts/` and `.github/`.

## Changing the name or moving to a domain
Commit everything first, then:

    scripts/rename "New Name" --dry-run     # see what would change
    scripts/rename "New Name"               # name, slug (folder + repo + address)
    scripts/rename --domain newname.co.uk   # later, once the domain is registered

It changes the name in every file, the folder (`websites/<slug>`), the GitHub repo and the site address. Check `git diff`, then commit and push. Two things it can't do:
- **`og.png`** has the name in the picture. Retake it: open the site at 1200×630 and screenshot the top of the page.
- **The silver tile** (logo, favicon, hero) shows Ag and 47. Redraw it if the new name drops the silver idea.

The email on the contact button is still the personal Gmail address; swap `data-user` and `data-domain` in `index.html` once there's a company address.
