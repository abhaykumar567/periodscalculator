# INSTALL Guide (CycleCare)

1. **Server prerequisites**: Node 20+, npm, PostgreSQL, Nginx.
2. **Upload source** to `/var/www/cyclecare`.
3. **Create database** and user in PostgreSQL.
4. **Configure env** from `.env.example`.
5. **Install dependencies**: `npm ci`.
6. **Run migrations**: `npx prisma migrate deploy`.
7. **Seed admin/default data**: `npm run seed`.
8. **Build app**: `npm run build`.
9. **Run with PM2**: `pm2 start npm --name cyclecare -- start`.
10. **Nginx domain config**:
    - Proxy `server_name yourdomain.com` to `http://127.0.0.1:3000`.
11. **SSL**: `certbot --nginx -d yourdomain.com`.
12. **Go-live check**: visit home + `/admin/login`, confirm calculator and admin save/export.
