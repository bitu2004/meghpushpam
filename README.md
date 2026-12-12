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

## Structure

- React application: `src/`
- Public assets: `public/images/`
- SEO files: `public/robots.txt` and `public/sitemap.xml`

## Deploy frontend to Render

Create a **Static Site** in Render and connect this repository:

- Branch: `main`
- Root Directory: leave blank
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

Add a Render rewrite rule so direct visits and refreshes on React Router URLs work:

- Source: `/*`
- Destination: `/index.html`
- Action: `Rewrite`

Do not add a backend service for this frontend-only deployment. Review the contact, newsletter and admin limitations below before publishing.

## Static Admin Panel

The React admin demo is available at `/admin.html`.

- Admin ID: `admin`
- Password: `meghpushpam2026`

This is a browser-only demonstration panel. It stores form submissions and settings in localStorage and is not secure for public production use. Contact and newsletter submissions are not delivered to a server. A real deployment requires server-side authentication, database storage and secure form handling.
