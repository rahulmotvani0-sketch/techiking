#!/usr/bin/env python3
"""
Generate a multi-tab Excel master tracker (Techiking_Partnership_Lead_Tracker.xlsx)
directly from tracker_v2.db — mirroring the SharePoint workbook structure.
"""

from __future__ import annotations

import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill

HEADER_FILL = PatternFill(start_color="1E3A8A", end_color="1E3A8A", fill_type="solid")
HEADER_FONT = Font(color="FFFFFF", bold=True)


def _write_sheet_header(ws, headers: list[str]) -> None:
    ws.append(headers)
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=col_idx)
        cell.fill = HEADER_FILL
        cell.font = HEADER_FONT
    ws.freeze_panes = "A2"


def export_tracker_xlsx(db_path: Path, out_path: Path) -> dict[str, int]:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    try:
        prospects = conn.execute(
            """
            SELECT p.id, p.company_name, p.website_url, p.canonical_domain,
                   p.hq_region, p.focus_area, p.source_type, p.created_at,
                   (SELECT c.display_email FROM contacts c WHERE c.prospect_id = p.id ORDER BY c.id DESC LIMIT 1) AS email,
                   (SELECT c.route_source_url FROM contacts c WHERE c.prospect_id = p.id ORDER BY c.id DESC LIMIT 1) AS route_url,
                   (SELECT q.reason FROM qualification_decisions q WHERE q.prospect_id = p.id ORDER BY q.id DESC LIMIT 1) AS reason,
                   (SELECT m.status FROM messages m WHERE m.prospect_id = p.id ORDER BY m.id DESC LIMIT 1) AS msg_status
            FROM prospects p
            ORDER BY p.id DESC
            """
        ).fetchall()

        messages = conn.execute(
            """
            SELECT m.id, p.company_name, m.recipient, m.subject, m.message_type,
                   m.status, m.attachment_sha256, m.attempt_count, m.last_error,
                   m.created_at, m.updated_at
            FROM messages m
            LEFT JOIN prospects p ON p.id = m.prospect_id
            ORDER BY m.id DESC
            """
        ).fetchall()

        suppressions = conn.execute(
            "SELECT id, target, target_type, reason, source, actor, created_at FROM suppressions ORDER BY id DESC"
        ).fetchall()

        wb = Workbook()

        # 1. Dashboard
        ws_dash = wb.active
        ws_dash.title = "Dashboard"
        _write_sheet_header(ws_dash, ["Metric", "Value", "Updated (UTC)"])
        now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
        sent_count = sum(1 for m in messages if m["status"] == "SENT")
        brochure_count = sum(1 for m in messages if m["status"] == "SENT" and m["attachment_sha256"])
        pending_count = sum(1 for m in messages if m["status"] in ("DRAFT", "PENDING_APPROVAL", "QUEUED"))
        failed_count = sum(1 for m in messages if m["status"] in ("FAILED", "BOUNCED"))
        metrics = [
            ("Total Prospects", len(prospects)),
            ("Total Outreach Messages", len(messages)),
            ("Emails Sent", sent_count),
            ("Emails with Verified Brochure SHA256", brochure_count),
            ("Pending / Draft / Queued", pending_count),
            ("Failed / Bounced", failed_count),
            ("Active Suppressions", len(suppressions)),
        ]
        for label, value in metrics:
            ws_dash.append([label, value, now_iso])

        # 2. Lead Tracker
        ws_leads = wb.create_sheet("Lead Tracker")
        _write_sheet_header(
            ws_leads,
            ["ID", "Company", "Website", "Domain", "HQ Region", "Focus Area", "Official Email", "Route URL", "Status", "Notes / Score", "Created At"],
        )
        for r in prospects:
            ws_leads.append([
                r["id"],
                r["company_name"],
                r["website_url"],
                r["canonical_domain"],
                r["hq_region"],
                r["focus_area"],
                r["email"] or "",
                r["route_url"] or "",
                r["msg_status"] or "RESEARCH",
                r["reason"] or "",
                r["created_at"],
            ])

        # 3. Outreach Log
        ws_out = wb.create_sheet("Outreach Log")
        _write_sheet_header(
            ws_out,
            ["ID", "Company", "Recipient", "Subject", "Type", "Status", "Brochure SHA256", "Attempts", "Last Error", "Created At", "Updated At"],
        )
        for m in messages:
            ws_out.append([
                m["id"],
                m["company_name"] or "",
                m["recipient"],
                m["subject"],
                m["message_type"],
                m["status"],
                m["attachment_sha256"] or "",
                m["attempt_count"],
                m["last_error"] or "",
                m["created_at"],
                m["updated_at"],
            ])

        # 4. Suppressions
        ws_sup = wb.create_sheet("Suppressions")
        _write_sheet_header(ws_sup, ["ID", "Target", "Type", "Reason", "Source", "Actor", "Created At"])
        for s in suppressions:
            ws_sup.append([s["id"], s["target"], s["target_type"], s["reason"], s["source"], s["actor"], s["created_at"]])

        # 5. Data QA
        ws_qa = wb.create_sheet("Data QA")
        _write_sheet_header(ws_qa, ["ID", "Company", "Domain", "Issue"])
        for r in prospects:
            if not r["email"]:
                ws_qa.append([r["id"], r["company_name"], r["canonical_domain"], "Missing verified official email"])
            if not r["hq_region"] or r["hq_region"].lower() in ("unknown", ""):
                ws_qa.append([r["id"], r["company_name"], r["canonical_domain"], "Unverified HQ region"])

        out_path.parent.mkdir(parents=True, exist_ok=True)
        wb.save(out_path)
        return {
            "prospects": len(prospects),
            "messages": len(messages),
            "suppressions": len(suppressions),
            "sent": sent_count,
        }
    finally:
        conn.close()


if __name__ == "__main__":
    base = Path(__file__).resolve().parents[1]
    stats = export_tracker_xlsx(base / "tracker_v2.db", base / "Techiking_Partnership_Lead_Tracker.xlsx")
    print("EXPORTED:", stats)
