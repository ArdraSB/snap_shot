# Snap-shot

A responsive photography portfolio and digital-product storefront built with React and Vite. Visitors can browse photography, compare and shop editing presets, and explore mobile wallpapers.

## Tech stack

- React 19
- Vite 8
- JavaScript and CSS
- Oxlint

## Features

- **Portfolio:** Filter the photography gallery by category, shuffle to a random photo, and open a keyboard-navigable lightbox. Brand work and wallpaper previews have their own browsing controls.
- **Preset store:** Browse preset product cards, compare before-and-after edits with interactive sliders, and follow download or checkout links.
- **Wallpaper store:** Browse wallpaper previews, change phone preview sizes, and open full-size previews.
- **Scroll reveals:** Portfolio sections and gallery photos, plus individual components on the preset and wallpaper pages, reveal as they enter the viewport and hide again when scrolled out. Reveals use `IntersectionObserver`, respect reduced-motion preferences, and fall back to visible content when motion is reduced or observers are unavailable.
- **In-app navigation:** Preset and wallpaper pages are selected through URL hashes and browser history, with controls to return to the portfolio.

## Getting started

Requires Node.js and npm. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run Oxlint

## Project assets

- `public/gallery/` — portfolio gallery photos
- `public/Preset/` — before-and-after preset images
- `public/Wallpaper/` — wallpaper preview images
- `public/resource/` — downloadable preset files
- `public/watermark/` — site logo and branding assets

The portfolio photo list and category labels are defined in `src/App.jsx`. Preset products and wallpaper products are defined in `src/Preset.jsx` and `src/Wallpaper.jsx`, respectively. Shared store-page scroll reveals are implemented by `src/useScrollReveal.js`.
