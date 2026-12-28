# RCtoC-landing-page

Marketing site for RCToC (Realty Contract to Close). This is Phase 6: a static page
with live HTML for navigation, headlines, pricing, and calls to action. The product
images are cropped concept illustrations, not screenshots of the app.

## Run locally

No build step is needed.

```bash
python3 -m http.server 4173
# open http://localhost:4173
```

## Set the app URL before launch

All sign-in, sign-up, privacy, and terms links read `appUrl` from
`assets/config.js`. The current value is `https://app.rctoc.com` (a placeholder
until the app domain is chosen and deployed). Edit that one file and reload; the
HTML fallbacks use the same URL.

## Files

- `index.html` — page content and sections
- `styles.css` — layout, colors, responsive rules
- `main.js` — mobile menu and app links
- `assets/config.js` — app origin for all account and legal links
- `assets/img/` — cropped WebP illustrations exported from the owner's graphics set
- `assets/fonts/manrope-latin.woff2` — Manrope variable font (SIL Open Font License)
- `assets/fonts/newsreader-latin.woff2` — Newsreader variable font for headings (SIL Open Font License)
- `GRAPHICS.md` — review notes and placement plan for the owner's graphics set

## Design notes

The page is set like a short document or closing binder: warm paper background,
ink navy text, brass rules, a serif display face for headlines, and clean sans type
for body copy. Sections use plain rules, tables, and framed plates instead of
rounded cards, gradients, or glowing effects. Headlines and calls to action are live
HTML; each illustration has a visible caption that says it is a concept with sample
data.

## Graphics used

All images are cropped from the `RCtoC-Web-Graphics` source set (which stays out of
the repository) and exported at 950–1100 px wide to keep the commits small.

| Site image | Source file | Notes |
| --- | --- | --- |
| `hero.webp` | `01-Approved-hero/approved-hero.png` | Laptop, house, and keys crop; baked headline removed |
| `deadlines.webp` | `02-Supporting-graphics/deadline-milestones.png` | Laptop dashboard crop; sample "Due in N days" labels differ from the source concept |
| `vendors.webp` | `02-Supporting-graphics/vendor-coordination-overview.png` | Laptop dashboard crop; portrait photos and add-on tile left out |
| `assistant.webp` | `02-Supporting-graphics/automated-communications.png` | Laptop and reminder cards; portrait column left out; copy states no delivery tracking and approval before send |
| `closing.webp` | `02-Supporting-graphics/closing-readiness.png` | Closing checklist laptop crop; copy does not claim the percent-progress tile |

Not used: `office-collaboration`, `transaction-management`, `inspection-repair-coordination`,
and all `03-Earlier-concepts-not-for-production` files. Those show features the app
does not have or need photo-rights checks.

## Before launch

1. Choose the final brand mark and palette (the page uses a navy, paper, and brass
   look with a line-drawn house mark; the app still uses its placeholder "RC" mark
   and gold accents).
2. Set `appUrl` in `assets/config.js` after the app is deployed, and confirm the legal
   pages at `/privacy` and `/terms` have counsel-reviewed text.
3. Re-export the images at about 1600 px wide when binaries can be committed outside
   the GitHub API tool size limit, or replace them with real app screenshots.
4. Decide where to host this static site (for example Cloudflare Pages, Netlify, or
   Railway). It needs no environment variables or server.
