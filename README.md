# CycleCare

Production-ready period, ovulation, and fertile window calculator with inclusive UX and full admin panel.

## Features
- Multi-step calculator wizard with local-first storage, Cycle Snapshot, and 3-month forecast.
- Inclusive language and privacy reassurance.
- SEO pages: Home, How it works, FAQs, Privacy, Terms, Blog index/detail.
- Admin panel (`/admin`) with auth, settings, FAQ/blog CRUD (JSON editor), ads config, SEO, export/import.
- Prisma + PostgreSQL schema for admin/content and audit-ready architecture.
- Rate-limited login, JWT cookie auth, middleware route protection.
- Sitemap and robots support.
- Unit tests for calculator logic.

## Local setup
1. Copy env:
```bash
cp .env.example .env
```
2. Install deps:
```bash
npm install
```
3. Generate Prisma client + migrate:
```bash
npx prisma migrate dev --name init
npm run prisma:generate
```
4. Seed admin + defaults:
```bash
npm run seed
```
5. Run app:
```bash
npm run dev
```

## Build and run
```bash
npm run build
npm start
```

## Environment variables
See `.env.example`.

## First admin user
Set `ADMIN_EMAIL` + `ADMIN_PASSWORD`, then run `npm run seed`.

## Deployment
### VPS (Nginx + PM2)
- Provision Ubuntu + Node 20 + PostgreSQL.
- `git clone`, set `.env`, `npm ci`, `npm run build`.
- Run `pm2 start npm --name cyclecare -- start`.
- Configure Nginx reverse proxy to `localhost:3000`.
- Use Certbot for SSL.

### Shared hosting (Node-capable)
- If host supports Node app process, upload project and run `npm ci && npm run build`.
- Configure startup command `npm start`.
- Attach managed PostgreSQL.
- If Node not supported, use VPS or platform (Railway/Render/Fly.io).

## Security notes
- Set strong `JWT_SECRET` in production.
- Keep `ADMIN_PASSWORD` strong and rotated.
- Add strict CSP headers via reverse proxy.
- Avoid exposing admin route publicly without HTTPS.
