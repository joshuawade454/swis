# Setup notes (Base44 sandbox)

- Run everything with Compose: `docker compose -f docker-compose.base44.yml up -d`.
  Services: `install` (one-shot `npm install` into the shared `node_modules`
  volume), `api` (Express on 8000), `web` (Vite dev server on 3000).
- Port 3000 serves Vite in dev mode, so edits hot-reload. `web` proxies `/api`
  to the `api` service via `API_PROXY_TARGET`; no CORS is involved.
- Vite binds `0.0.0.0`; the preview host is allowed through the platform's
  `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`. `CHOKIDAR_USEPOLLING=1` makes file
  watching work over the bind mount.
- SQLite lives in the `api_data` volume (`DATA_DIR=/data`), so data survives
  restarts. Local non-Docker runs use `./data` instead.
- No secrets are required. `better-sqlite3` ships prebuilt binaries for Node 22,
  so no compiler toolchain is needed.

## Verify

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
curl -s http://localhost:8000/api/health
docker compose -f docker-compose.base44.yml ps
```

Typecheck: `docker compose -f docker-compose.base44.yml exec -T api npm run typecheck`.
