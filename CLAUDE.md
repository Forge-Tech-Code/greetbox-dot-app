# CLAUDE.md

The website for **Greetbox**, an Android app for sending greeting cards. Vite, React and vite-react-ssg, plain CSS in
`src/index.css`. Same shape as the other app sites (`../booknook-dot-lol`, `../pomalo-dot-lifestyle`, `../tendapp-dot-xyz`, `../sprig-dot-quest`).

**This repo is public.** Only the website belongs here: no app code, no secrets, nothing about where the app's code
lives or how it is built. Commit messages carry no `Co-Authored-By` or session trailers.

## Commands

```bash
source ~/.nvm/nvm.sh && nvm use 26 && npm ci && npm run build && npm test
```

`npm run build && npm test` is the gate, and `.github/workflows/ci.yml` runs it on every push. The tests read the
**built** site, so build first. Locally, `CHROMIUM_PATH=/usr/bin/google-chrome npm test` skips the browser download.

- `tests/general.test.mjs`, `browser.test.mjs` and `lib.mjs` are the same in all ten sites: a change to one
  goes in all of them.
- `tests/page.test.mjs` holds this site's own rules. `tests/site.config.mjs` holds its pages and domain.
- When a test fails, fix the page, not the test, unless the rule itself changed.

## The card page

`public/card/` opens a received card: `https://greetbox.app/card/#…`. The card itself is after the `#`, which browsers
do not send to the server. It is plain HTML and JavaScript, outside React, and only opens cards. Making, buying and
scheduling happen in the app.

- `cards.js`, `scenes.js`, `card.css` and `painted/` are generated from the app. Never edit them here.
- `index.html` and `open.js` are written by hand.
- **Links already sent point here for good.** Never move this page or remove a picture. The small script in
  `index.html` at the root passes on older links that went to the home page.

## Rules

- It is for people who do not use many apps: text 19px or more, buttons 60px or taller, plain words. Check at 320px
  wide and with the text size doubled.
- Only features the app has. Prices on the home page match Google Play.
- Sympathy cards: nothing for sale, nothing playful.
- Never write a root-relative `/…` path; pages one directory down use `asset(path, depth)`.
- A new page needs an entry in `routes.jsx` twice (`routes` and `PAGES`), in `tests/site.config.mjs` and in `public/sitemap.xml`.
- `src/pages/Privacy.jsx` is the same policy the app shows. Change both together.

## What is placeholder

The terms (an unreviewed draft). The Play link 404s until the app is listed.

## Publishing

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. The domain is
**greetbox.app** (`public/CNAME`, `site.url`).
