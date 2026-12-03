# Sharanya Precision Industries — Website

Company website for Sharanya Precision Industries, Heggenahalli, Bangalore: ISO 9001:2015 certified manufacturer of gear blanks, forging components and CNC precision turned components.

It is a static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

## Structure

```
index.html        Page content
styles.css        Design, responsive layout and animations
script.js         Blueprint drawing, scroll animations, gallery, lightbox, quote form
assets/logo.png   MA logo
assets/img/       Factory, machine and product photos + ISO certificate
serve.py          Local preview server (no caching)
```

## Run locally

```bash
python serve.py        # http://localhost:5510
```

## Deploy

Live at https://sharanyaindustries.sarastralabs.com (Cloudflare, configured in `wrangler.jsonc`).

```bash
npx wrangler deploy
```

The folder also works as-is on any static host. The entry point is `index.html`.

## Notes

- The quote form doesn't need a backend. It opens WhatsApp (+91 91647 24117) or the visitor's email app with the details filled in.
- After changing `styles.css` or `script.js`, bump the `?v=` number in `index.html` so browsers load the new file.
