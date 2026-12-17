# Meghpushpam Website

This repository contains the React + Vite + Tailwind frontend at the repository root. Legacy static HTML, CSS and JavaScript files have been removed.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```powershell
npm run build
npm run preview
```

s
## Structure

- React application: `src/`
- Public assets: `public/images/`
- SEO files: `public/robots.txt` and `public/sitemap.xml`

## Deploy to Render

Create a **Web Service** in Render and connect this repository:

- Branch: `main`
- Root Directory: leave blank
- Build Command: `npm install && npm run build`
- Start Command: `npm run server`

- Build Command: `npm install && npm run build`
- Start Command: `npm run server`
- Add persistent disk storage and set `DATA_DIR` to the mounted data directory.

## Secure Admin Panel

The admin is available at `/admin.html`.

Provision the administrator before deployment with `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables. On a first local run without these variables, the server prints a one-time temporary password to the server console. Change the temporary password immediately through Admin > Settings.

The server stores authoritative records in a SQLite-compatible database file, uses HTTP-only secure sessions, bcrypt password hashing, login rate limiting, and protected admin APIs. Browser localStorage is no longer used for enquiries or subscriptions.
