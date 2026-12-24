# Techiking Studio — Production Deployment Runbook

## 1. Prerequisites
- `.env` populated locally (never committed):
  - `ZOHO_EMAIL`, `ZOHO_APP_PASSWORD`
  - `OMNIROUTE_BASE_URL` (use `http://host.docker.internal:20128/v1` inside Docker), `OMNIROUTE_API_KEY`, `OMNIROUTE_MODEL`
  - `SERPER_API_KEY`, `HUNTER_API_KEY`
  - `LOCAL_API_TOKEN` (minimum 32 random chars)
  - Safe defaults: `DRY_RUN=false` (save drafts), `LIVE_SEND_ENABLED=false` (approve before sending).

## 2. Preflight & Static Site Checks
```bash
# Outreach Studio preflight
python3 tools/zoho-omniroute/preflight.py

# Public website (techiking.com)
npm run typecheck && npm run lint && npm run build && npm run verify:out
node --test tests/acceptance.test.mjs
```

## 3. Deploy with Docker Compose (Localhost-Bound)
```bash
cd tools/zoho-omniroute
docker compose build
docker compose up -d
```

## 4. Post-Deploy Verification
```bash
curl -fsS http://127.0.0.1:8787/healthz
curl -fsS http://127.0.0.1:8787/readyz
curl -fsS http://127.0.0.1:8787/api/preflight
```

## 5. Backup & Rollback
- **Backup SQLite:** `docker compose exec studio sqlite3 /data/tracker_v2.db ".backup /data/backup-$(date +%F).db"` (or copy `tracker_v2.db` locally before upgrades).
- **Rollback:**
  ```bash
  cd tools/zoho-omniroute
  docker compose down
  git checkout <previous-tag-or-commit>
  docker compose up -d --build
  ```
- **Emergency Send Halt:** Set `LIVE_SEND_ENABLED=false` in `.env` and restart container (`docker compose restart studio`).
