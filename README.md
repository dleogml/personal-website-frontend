# Unbox Korea

An English-language editorial guide to Korean culture, food, shopping, and public transportation.

## App structure

- `src/App.jsx` maps routes to the home page, starter guide index, four editorial guides, about page, privacy policy, and a useful not-found page.
- `src/components/` contains shared navigation, layout, and page-introduction components.
- `src/pages/` contains the editorial content and policy pages.
- `public/ads.txt` identifies the site's authorized AdSense seller.

Board, account, events, and contact-form features are not offered. Legacy board, notice, help, and login URLs are redirected to relevant published pages so they do not show placeholder screens.

## Getting started

With Node.js and pnpm installed, run:

```bash
pnpm install
pnpm dev
```

Run `pnpm build` to create a production build.
