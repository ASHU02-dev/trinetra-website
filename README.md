# Trinetra unified workspace

This folder bundles the three existing projects while keeping each project in its own folder. The root `index.html` is now the entry point for the complete main website, including its Kundli, Milan, horoscope, consultation, and booking pages.

## Projects

- root `index.html`: complete website (`http://localhost:5173`)
- `trinetra-website-main/trinetra-website-main`: website source and assets
- `trinetra-astro-dev-main`: standalone Kundli app (`http://localhost:5174`)
- `trinetra-backend-main`: Kundli API (`http://localhost:4000`)

## Setup and run

From this folder, install the workspace dependencies once and start the site and its supporting services:

```sh
npm install
npm run dev
```

Open `http://localhost:5173` for the complete website. The root `index.html` is served and transformed by Vite; opening it directly as a `file://` URL will not compile its React/JSX source. The Kundli app sends `/api/kundli` requests through the local Vite proxy to the backend. To use a different API URL, set `VITE_BACKEND_URL` before starting the dev server.

Build the complete website and standalone Kundli app with:

```sh
npm run build
```

The backend uses Swiss Ephemeris (`sweph`); its native dependency may require a compatible Node.js version and build tools on the host machine.

## Keeping projects separable

Each project folder retains its source layout and its own `package.json`. The root workspace file coordinates dependencies and scripts, while root `index.html` and `vite.config.js` provide the unified site entry point. To split the projects later, copy the three project folders out and install dependencies from each folder's `package.json` as usual.
