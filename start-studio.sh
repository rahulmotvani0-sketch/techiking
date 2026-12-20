#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STUDIO_DIR="${ROOT_DIR}/tools/zoho-omniroute"
ENV_FILE="${STUDIO_DIR}/.env"
PORT="${PORT:-8787}"
MODE="${1:-}"

echo "=== Starting Techiking Mail & Automation Studio ==="

if [[ ! -f "${ENV_FILE}" ]]; then
  echo "Error: Missing ${ENV_FILE}" >&2
  echo "Run: cp tools/zoho-omniroute/.env.example tools/zoho-omniroute/.env" >&2
  exit 1
fi

# 1. Start OmniRoute if not already reachable
OMNI_CODE="$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://localhost:20128/v1/models || echo "000")"
if [[ "${OMNI_CODE}" == "000" ]]; then
  if command -v omniroute >/dev/null 2>&1; then
    echo "OmniRoute not running — starting in background..."
    nohup omniroute > "${STUDIO_DIR}/omniroute.log" 2>&1 &
    for _ in $(seq 1 15); do
      sleep 1
      OMNI_CODE="$(curl -s -o /dev/null -w "%{http_code}" --max-time 2 http://localhost:20128/v1/models || echo "000")"
      [[ "${OMNI_CODE}" != "000" ]] && break
    done
  else
    echo "Warning: 'omniroute' CLI not found and http://localhost:20128 is unreachable." >&2
  fi
fi

# 2. Run upfront preflight verification (ICP, Brochure SHA-256, DB, OmniRoute, SMTP, Serper, Hunter)
echo ""
python3 "${STUDIO_DIR}/preflight.py"

# 3. Queue optional immediate discovery / worker pass in BACKGROUND so Studio opens immediately
if [[ "${MODE}" == "--dry-run" ]]; then
  echo ""
  echo "=== Queueing Serper.dev + Hunter.io + OmniRoute Discovery (Background Dry-Run) ==="
  python3 -c '
import sys
sys.path.insert(0, "'"${STUDIO_DIR}"'")
import mail_assistant as ma
ma.load_dotenv()
import web_ui
job_id = web_ui.enqueue_automation_job(max_new=4, max_send=0, dry_run=True)
print("Queued dry-run job:", job_id)
'
  nohup python3 "${STUDIO_DIR}/worker_cli.py" --once > "${STUDIO_DIR}/worker.log" 2>&1 &
  echo "Worker running in background (log: tools/zoho-omniroute/worker.log)"
elif [[ "${MODE}" == "--live" ]]; then
  echo ""
  if ! grep -q '^LIVE_SEND_ENABLED=true' "${ENV_FILE}"; then
    echo "[SAFE MODE] LIVE_SEND_ENABLED is not 'true' in tools/zoho-omniroute/.env."
    echo "Running v2 worker in dry-run mode. Set LIVE_SEND_ENABLED=true and DRY_RUN=false to send live."
  fi
  echo "=== Queueing v2 Durable Worker (Background) ==="
  python3 -c '
import sys
sys.path.insert(0, "'"${STUDIO_DIR}"'")
import mail_assistant as ma
ma.load_dotenv()
import web_ui
dry = "LIVE_SEND_ENABLED=true" not in open("'"${ENV_FILE}"'").read()
job_id = web_ui.enqueue_automation_job(max_new=4, max_send=0 if dry else 3, dry_run=dry)
print("Queued job:", job_id, "dry_run:", dry)
'
  nohup python3 "${STUDIO_DIR}/worker_cli.py" --once > "${STUDIO_DIR}/worker.log" 2>&1 &
  echo "Worker running in background (log: tools/zoho-omniroute/worker.log)"
elif [[ -n "${MODE}" ]]; then
  echo "Usage: ./start-studio.sh [--dry-run|--live]" >&2
  exit 2
fi

# 4. Check if Studio port is already in use
if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:${PORT}/api/preflight"; then
  echo ""
  echo "Techiking Studio is already running at http://127.0.0.1:${PORT}"
  exit 0
fi

# 5. Launch Techiking Studio immediately
echo ""
echo "Opening Techiking Studio at http://127.0.0.1:${PORT} (Ctrl+C to stop)..."
export PORT
exec python3 "${STUDIO_DIR}/web_ui.py"
