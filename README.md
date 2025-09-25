# Simple Single-Page App

This is a framework-free SPA with a theme toggle, a counter, and a small todo list. It’s pure HTML/CSS/JS.

Quick run options

- Easiest: double‑click index.html to open it in your browser.
- Serve locally (optional):
  - Python 3: python3 -m http.server 3000
    - Then open http://localhost:3000
  - Node (npx):
    - npx serve -l 3000
      - or: npx http-server -p 3000
    - Open http://localhost:3000
- WebStorm:
  - Right‑click index.html → Open in Browser (or click the globe icon in the top‑right of the editor).
  - Optionally, enable the built‑in server via Preferences → Build, Execution, Deployment → Debugger → Built-in server.
- VS Code (if you use it):
  - Install the “Live Server” extension, then right‑click index.html → Open with Live Server.

What’s inside

- index.html — the page markup
- styles.css — light/dark theme and layout
- app.js — theme toggle, counter, and todo list logic (with localStorage persistence)

No build step is required. Any modern browser will work.

Deploy to GitHub Pages via GitHub Actions

1) Push to main (or trigger manually)
- This repo includes a workflow at .github/workflows/deploy-pages.yml.
- On every push to the main branch (and on manual workflow_dispatch), it will deploy the contents of this repo to GitHub Pages.

2) One-time repo setup (owner/maintainer)
- Go to Settings → Pages.
- Ensure “Source: GitHub Actions” is selected. The workflow will create/update the deployment environment automatically.

3) Your site URL
- After the first successful run, your site will be available at:
  - https://<your-username>.github.io/<your-repo>/
- The workflow output will also show the exact URL as the environment URL.

Notes
- The project is a static site (index.html, styles.css, app.js). No build is needed.
- A .nojekyll file is included so assets are served as-is (disables Jekyll processing).
- If you use a custom domain, configure it in Settings → Pages and add your DNS records accordingly.