# Weather Dashboard

A simple weather dashboard using OpenWeatherMap API.

Setup

1. Copy `.env.example` to `.env` and add `OPENWEATHER_KEY`.
2. Install dependencies and run the included dev server (it injects your `OPENWEATHER_KEY` for the client):

```bash
npm install
npm start
```

Then open `http://localhost:3000` in your browser.

Files

- `index.html` — main UI
- `css/` — styles
- `js/` — app code
- `assets/` — icons

Notes

The dev server serves `/env.js` that sets `window.__ENV.OPENWEATHER_KEY`. `js/config.js` reads that value automatically. For static hosting, set `CONFIG.KEY` manually.
