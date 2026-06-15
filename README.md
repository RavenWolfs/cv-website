# M. Imaduddin Al Farobi — Personal Portfolio

A bilingual (Indonesian / English) personal CV & portfolio website built from my
portfolio PDF. Dark theme with an orange accent, fully responsive, no build step.

**Live site:** _add your Vercel URL here after deploying_

## Tech
- Plain **HTML + CSS + JavaScript** (no framework, no build)
- Google Fonts: Archivo (display) + Inter (body)
- Language toggle (ID/EN) persisted in `localStorage`
- Scroll-reveal animations, animated skill bars, responsive mobile nav

## Structure
```
.
├── index.html          # Single-page site
├── css/styles.css      # Theme + layout + responsive
├── js/main.js          # i18n dictionary, nav, scroll effects
├── assets/
│   ├── profile.jpg     # Portrait
│   ├── hero-bg.jpg     # Hero background
│   └── favicon.svg     # Orange asterisk mark
├── vercel.json         # Static hosting config (clean URLs)
└── .gitignore
```

## Run locally
Any static server works. For example:
```bash
npx serve .
# or
python -m http.server 5173
```
Then open the printed URL.

## Deploy to Vercel (GitHub flow)
1. Create an empty repo at <https://github.com/new> (e.g. `cv-website`), no README.
2. Push this folder:
   ```bash
   git init
   git add -A
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/cv-website.git
   git push -u origin main
   ```
3. Go to <https://vercel.com/new>, **Import** the repo.
   - Framework Preset: **Other**
   - Build Command: _(leave empty)_
   - Output Directory: `./`
4. Click **Deploy**. Every push to `main` redeploys automatically.

> Alternative (no GitHub): run `npx vercel deploy --prod` from this folder and follow the prompts.

## TODO before sharing
- [ ] Replace the LinkedIn placeholder in `index.html` (`data-link="linkedin"`) with your real profile URL.
- [ ] (Optional) Swap `assets/profile.jpg` for a higher-resolution photo.
