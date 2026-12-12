# Meghpushpam Website

This repository contains the React migration in `frontend/`. Legacy static HTML, CSS, JavaScript and scaffold files have been removed.

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```powershell
cd frontend
npm run build
npm run preview
```

## Structure

- React application: `frontend/src/`
- Public assets: `frontend/public/images/`
- SEO files: `frontend/public/robots.txt` and `frontend/public/sitemap.xml`
- Original brand images: `images/`

## Static Admin Panel

The React admin demo is available at `/admin.html`.

- Admin ID: `admin`
- Password: `meghpushpam2026`

This is a browser-only demonstration panel. It stores form submissions and settings in localStorage and is not secure for public production use. A real deployment requires server-side authentication, database storage and secure form handling.
