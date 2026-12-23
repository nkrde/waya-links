# WAYA Links

Link page for the Instagram bio. One static page, no build, no CMS.

- `index.html` is the whole page. To change a link, title or button text, edit it directly.
  Each card is an `<article class="card ...">` block; the button link is the `href` on `<a class="cta">`.
- Icons: `icon-fno.svg`, `icon-equity.svg`, `icon-mcx.svg`. Fonts: `Sora.ttf`. Social icons: `icons.js`.
- Social links are in the small script at the bottom of `index.html` (object `S`).

## Hosting
Any static host works (our server via nginx, Vercel, Netlify, GitHub Pages).
Serve the folder as-is, point a domain such as links.thewaya.com at it, enable HTTPS,
then put that URL in the Instagram bio.

## CMS (optional)
`/admin` edits `site.json` through the GitHub API (fine-grained token, Contents read/write on this repo).
The page reads `site.json` on load, so CMS changes go live after the host redeploys (about a minute).
Devs can also edit `site.json` directly instead of `index.html`.
