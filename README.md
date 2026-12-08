# Steel Toe Tees website

Plain HTML/CSS/JS. No build step. Open `index.html` in a browser, or run
`python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Files
- `index.html`: all page content and wording
- `css/styles.css`: styles. **Brand colors and fonts are CSS variables at the top (`:root`).**
- `js/main.js`: mobile menu + quote form (mailto). `QUOTE_EMAIL` / `USE_MAILTO` at the top.
- `assets/logo.png`: the logo used everywhere on the site (transparent PNG made from `logo.jpg`)
- `assets/logo-512.png`, `favicon.png`, `apple-touch-icon.png`: smaller logo sizes (social preview / browser tab / phone home screen)
- `assets/mockup-*.jpg`: AI-generated product mockups (labeled "Mockup" on the site)

## Common changes
- **Swap the logo:** replace `assets/logo.png` (same filename). Regenerate the favicon files if you want them to match.
- **Change colors:** edit `--color-hivis`, `--color-orange`, `--color-charcoal` in `css/styles.css`.
- **Change wording:** edit the text in `index.html` (sections are marked with `====` comments).
- **Quote form:** right now it opens the visitor's email app addressed to hello@steeltoetees.com.
  To use a form service (Formspree, Web3Forms, etc.), follow the comment above the `<form>` in `index.html`.

## Hosting (recommended: GitHub Pages + Porkbun DNS, $0)
1. Create a free GitHub account and a **public** repo (e.g. `steeltoetees-site`); upload this folder's contents (not the preview PNGs).
2. Repo > Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Same page > Custom domain: `steeltoetees.com` > Save. (This adds a `CNAME` file.)
4. Porkbun > Domain Management > steeltoetees.com > DNS > Quick DNS Config > **GitHub**,
   then enter `www` and your `USERNAME.github.io`. (Remove the default `pixie.porkbun.com` parking records if asked.)
5. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in GitHub Pages settings.
6. Porkbun > Email Forwarding (free): forward `hello@steeltoetees.com` to your real inbox.
