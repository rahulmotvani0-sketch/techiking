#!/usr/bin/env python3
"""
Upfront preflight verification (inspired by OpenOutreach fail-fast checks).
Checks: OmniRoute API, Zoho SMTP login, Brochure PDF integrity, ICP config files, SQLite DB.
"""

from __future__ import annotations

import hashlib
import json
import os
import smtplib
import sqlite3
import ssl
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
REPO_ROOT = BASE_DIR.parents[1]
sys.path.insert(0, str(BASE_DIR))
import mail_assistant as ma  # noqa: E402


def run_preflight(check_smtp_login: bool = True) -> dict:
    ma.load_dotenv()
    cfg = ma.get_config()
    checks: list[dict] = []

    def add(name: str, ok: bool, detail: str) -> None:
        checks.append({"check": name, "ok": ok, "detail": detail})

    # 1. ICP config files
    for fname in ("product.md", "target.md"):
        p = BASE_DIR / "config" / fname
        add(f"config/{fname}", p.exists() and p.stat().st_size > 100, f"{p.stat().st_size if p.exists() else 0} bytes")

    # 2. Brochure PDF
    brochure = REPO_ROOT / "AL Technovations Brochure.pdf"
    if brochure.exists() and brochure.stat().st_size > 10_000:
        digest = hashlib.sha256(brochure.read_bytes()).hexdigest()[:16]
        add("brochure_pdf", True, f"{brochure.stat().st_size} bytes sha256:{digest}")
    else:
        add("brochure_pdf", False, f"Missing or too small: {brochure}")

    # 3. SQLite DB
    db_path = BASE_DIR / "tracker_v2.db"
    try:
        conn = sqlite3.connect(db_path)
        count = conn.execute("SELECT COUNT(*) FROM prospects").fetchone()[0]
        sup_count = conn.execute("SELECT COUNT(*) FROM suppressions").fetchone()[0]
        conn.close()
        add("tracker_v2_db", True, f"{count} prospects, {sup_count} suppressions")
    except Exception as exc:  # noqa: BLE001
        add("tracker_v2_db", False, str(exc))

    # 4. OmniRoute API
    try:
        data = ma.omniroute_request(cfg, "/models")
        models = data.get("data") or []
        add("omniroute_api", len(models) > 0, f"{len(models)} models at {cfg['omniroute_url']}")
    except Exception as exc:  # noqa: BLE001
        add("omniroute_api", False, str(exc))

    # 5. Zoho SMTP login
    if check_smtp_login:
        if not cfg["zoho_password"]:
            add("zoho_smtp", False, "ZOHO_APP_PASSWORD not set")
        else:
            try:
                ctx = ssl.create_default_context()
                with smtplib.SMTP_SSL(cfg["smtp_host"], int(cfg["smtp_port"]), context=ctx, timeout=15) as server:
                    server.login(cfg["zoho_email"], cfg["zoho_password"])
                    server.noop()
                add("zoho_smtp", True, f"Authenticated {cfg['zoho_email']} @ {cfg['smtp_host']}:{cfg['smtp_port']}")
            except Exception as exc:  # noqa: BLE001
                add("zoho_smtp", False, str(exc))

    # 6. Optional Lead Discovery & Verification APIs
    for env_key, label in (("SERPER_API_KEY", "serper_api"), ("HUNTER_API_KEY", "hunter_api")):
        configured = bool(os.environ.get(env_key, "").strip())
        add(label, True, "configured" if configured else "optional (not set in .env)")

    ok_all = all(c["ok"] for c in checks)
    return {"ok": ok_all, "checks": checks}


def main() -> int:
    result = run_preflight(check_smtp_login=True)
    if "--json" in sys.argv:
        print(json.dumps(result, indent=2))
    else:
        print("=== Techiking Outreach Preflight ===")
        for c in result["checks"]:
            tag = "PASS" if c["ok"] else "FAIL"
            print(f"  [{tag}] {c['check']}: {c['detail']}")
        print("OVERALL:", "READY" if result["ok"] else "BLOCKED")
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
