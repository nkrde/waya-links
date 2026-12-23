# WAYA Links

A self-hosted link-in-bio page for the Instagram bio, with its own CMS. No dependencies.

## Run
    ADMIN_PASSWORD='set-a-strong-one' PORT=8080 node server.js

- Public page:  http://YOUR-DOMAIN/        (put this in the Instagram bio, e.g. https://links.thewaya.com)
- CMS:          http://YOUR-DOMAIN/admin   (password from ADMIN_PASSWORD)

Needs Node 18 or newer. All content lives in `data/site.json`. Back up that file.

## CMS features
Edit name, bio and photo; add, edit, hide/show, delete and drag-reorder links; social icons; footer.
Click counts per link are tracked: every button goes through /go/<id>, which counts the click and redirects.
Changes stay as a Draft until you press Publish.

## Hosting (for developers)
1. Copy this folder to the server and run it with pm2 or systemd (`pm2 start server.js --name waya-links`).
2. Put nginx (or similar) in front with HTTPS, proxying a subdomain such as links.thewaya.com to port 8080.
3. Restrict /admin to the office network/VPN in nginx if possible, in addition to the password.
4. Update the Instagram bio link to the new domain.

## Production notes
- Login sessions are in memory; a restart logs everyone out (by design, simple).
- For multiple editors or audit history, swap data/site.json for a database.
