# WAYA Links (GitHub Pages version)

- Public page: https://YOUR-DOMAIN/            → put in the Instagram bio
- CMS:         https://YOUR-DOMAIN/admin.html

Works on Vercel (import repo, framework: Other, no build command) or GitHub Pages.
The CMS always saves to nkrde/waya-links (set in admin.html: REPO).

## Setup (one time)
1. Push these files to the repo's main branch.
2. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: main, folder: / (root).
3. Create a fine-grained token: GitHub → Settings → Developer settings → Fine-grained tokens →
   Repository access: only this repo → Permissions: Contents = Read and write.
4. Open /admin.html, paste the token, edit, press Publish. The page updates in about a minute.

All content is in site.json. Every Publish is a commit, so the repo history is your undo.
Note: the repo must be public for free GitHub Pages, so site.json is public (it holds only what the page shows).
Click counts are not available on GitHub Pages; the self-hosted Node version (waya-links.zip) has them.
