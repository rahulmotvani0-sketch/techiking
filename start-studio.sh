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

# 3. Optional immediate discovery pass (Serper.dev + Hunter.io + OmniRoute)
if [[ "${MODE}" == "--dry-run" ]]; then
  echo ""
  echo "=== Running Serper.dev + Hunter.io + OmniRoute Discovery (Dry-Run) ==="
  python3 "${STUDIO_DIR}/automation.py" run --max-new 4 --dry-run
  echo ""
  echo "Latest rows in master_tracker.csv:"
  head -n 6 "${STUDIO_DIR}/master_tracker.csv" 2>/dev/null || true
elif [[ "${MODE}" == "--live" ]]; then
  echo ""
  echo "=== Running Serper.dev + Hunter.io + OmniRoute Discovery (Live Send) ==="
  python3 "${STUDIO_DIR}/automation.py" run --max-new 4 --max-send 3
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

# 5. Launch Techiking Studio (foreground)
echo ""
echo "Opening Techiking Studio at http://127.0.0.1:${PORT} (Ctrl+C to stop)..."
export PORT
exec python3 "${STUDIO_DIR}/web_ui.py"
