# Mohammad Hasan — Portfolio

A single-page, interactive portfolio built with plain HTML/CSS/JS (no build step, no framework).

## Structure
```
portfolio/
├── index.html        # all content/markup
├── css/
│   └── style.css      # design tokens + styles
├── js/
│   └── main.js         # interactivity
└── README.md
```

## Run locally
Just open `index.html` in a browser — no server or build step needed.

For a nicer local dev loop (so relative fetches/fonts behave like production), you can also serve it:
```bash
cd portfolio
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploy
Drag-and-drop the whole `portfolio/` folder onto:
- **Vercel** (vercel.com) or **Netlify** (netlify.com) — instant static hosting, no config needed
- **GitHub Pages** — push the folder to a repo and enable Pages on the `main` branch
- **Hostinger** — upload via the file manager/FTP, since you already use it

## What's interactive
- **Terminal** in the hero — type `help` for a list of commands (`about`, `skills`, `coding`, `projects`, `experience`, `contact`, `sudo hire-me`, ...)
- Animated stat counters in the **Coding Profiles** section
- Filterable **Skills** chips
- Tilt-on-hover project & stat cards, magnetic buttons
- Scroll progress bar, scroll-reveal animations, active-section nav highlighting
- Fully responsive, keyboard-focus visible, and respects `prefers-reduced-motion`

## Customize
- Colors, fonts, spacing: CSS variables at the top of `css/style.css`
- Content: edit the relevant `<section>` in `index.html`
- Terminal commands/output: the `commands` object in `js/main.js`

## To personalize before publishing
- Swap the placeholder `https://github.com` link in the Contact section and footer for your real GitHub profile URL
- Add a real portfolio/resume link if you have one hosted elsewhere
