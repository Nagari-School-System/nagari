# Nagari website

Public website for Nagari School System. Built with Next.js and deployed from the `main` branch to [nagari-schools.vercel.app](https://nagari-schools.vercel.app).

## What this repository contains

The site presents the product, explains its features, and accepts “Request a Demo” enquiries. The form submits to the separate [Nagari API](https://github.com/Nagari-School-System/nagari-backend-api); it does not store enquiries in the browser.

- `app/` — routes, page metadata, and global styles
- `components/` — shared page sections and navigation
- `public/` — brand assets

## Local development

Requires Node.js and npm.

```sh
npm ci
cp .env.local.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` to the API origin, such as `http://localhost:8000`. Open `http://localhost:3000`.

## Checks

```sh
npm run lint
npm run build
```

## Deployment

Vercel deploys this repository from `main` in the Nagari account. Set `NEXT_PUBLIC_API_URL=https://nagari-api-prod.onrender.com` in the Vercel project. The API must allow the website origin in `CORS_ORIGINS`.

Keep API keys and account credentials in the hosting providers, never in Git. The local `api keys.txt` file is ignored and is not part of the application.
