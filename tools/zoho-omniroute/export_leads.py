#!/usr/bin/env python3
"""
Sequencer-ready CSV exporter (inspired by OpenOutreach).
Outputs standard columns that import cleanly into Zoho Campaigns, Instantly, or Smartlead,
excluding suppressed domains/emails, and keeping the plain-language `reason` per lead.
"""

from __future__ import annotations

import csv
import io
import sqlite3
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "tracker_v2.db"
OUT_CSV = BASE_DIR / "leads_export.csv"

COLUMNS = [
    "email",
    "first_name",
    "last_name",
    "company",
    "title",
    "website",
    "hq_region",
    "focus_area",
    "reason",
    "lead_id",
    "qualified_at",
]


def build_sequencer_csv(db_path: Path = DB_PATH) -> tuple[str, int]:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    try:
        suppressed = {
            r["target"].strip().lower()
            for r in conn.execute("SELECT target FROM suppressions").fetchall()
        }
        rows = conn.execute(
            """
            SELECT p.id, p.company_name, p.canonical_domain, p.website_url,
                   p.hq_region, p.focus_area, p.created_at,
                   (SELECT c.display_email FROM contacts c WHERE c.prospect_id = p.id ORDER BY c.id DESC LIMIT 1) AS email,
                   (SELECT q.reason FROM qualification_decisions q WHERE q.prospect_id = p.id ORDER BY q.id DESC LIMIT 1) AS reason
            FROM prospects p
            ORDER BY p.id DESC
            """
        ).fetchall()

        buf = io.StringIO()
        writer = csv.writer(buf)
        writer.writerow(COLUMNS)
        exported = 0
        for r in rows:
            email_addr = (r["email"] or "").strip()
            dom = (r["canonical_domain"] or "").strip().lower()
            if dom in suppressed or (email_addr and email_addr.lower() in suppressed):
                continue
            writer.writerow([
                email_addr,
                "",
                "",
                r["company_name"],
                "Partnerships Team",
                r["website_url"],
                r["hq_region"],
                r["focus_area"],
                (r["reason"] or "").replace("\n", " ").strip(),
                r["id"],
                r["created_at"],
            ])
            exported += 1
        return buf.getvalue(), exported
    finally:
        conn.close()


def main() -> int:
    csv_text, count = build_sequencer_csv()
    OUT_CSV.write_text(csv_text, encoding="utf-8")
    if "--stdout" in sys.argv:
        sys.stdout.write(csv_text)
    else:
        print(f"Exported {count} non-suppressed leads to {OUT_CSV}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
