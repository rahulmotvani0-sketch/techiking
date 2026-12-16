#!/usr/bin/env python3
"""
Local SQLite + CSV Master Tracker for Techiking Partnership & Outreach Automation.
Replaces SharePoint master tracker locally with atomic write + read-back verification.
"""

from __future__ import annotations

import csv
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "tracker.db"
CSV_PATH = BASE_DIR / "master_tracker.csv"

CSV_COLUMNS = [
    "id",
    "discovered_date",
    "company",
    "website",
    "hq_region",
    "focus_area",
    "contact_email",
    "route_source_url",
    "status",
    "brochure_attached",
    "sent_at",
    "notes",
    "next_action",
]


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def utc_today() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS prospects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            discovered_date TEXT NOT NULL,
            company TEXT NOT NULL,
            website TEXT NOT NULL UNIQUE,
            hq_region TEXT NOT NULL,
            focus_area TEXT NOT NULL,
            contact_email TEXT NOT NULL DEFAULT '',
            route_source_url TEXT NOT NULL DEFAULT '',
            status TEXT NOT NULL DEFAULT 'QUALIFIED',
            brochure_attached INTEGER NOT NULL DEFAULT 0,
            sent_at TEXT NOT NULL DEFAULT '',
            draft_subject TEXT NOT NULL DEFAULT '',
            draft_body TEXT NOT NULL DEFAULT '',
            notes TEXT NOT NULL DEFAULT '',
            next_action TEXT NOT NULL DEFAULT '',
            updated_at TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS suppressions (
            email TEXT PRIMARY KEY,
            reason TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS state (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS run_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ran_at TEXT NOT NULL,
            qualified_today INTEGER NOT NULL,
            sent_this_run INTEGER NOT NULL,
            summary TEXT NOT NULL
        )
        """
    )
    conn.commit()
    return conn


def sync_csv(conn: sqlite3.Connection) -> int:
    rows = conn.execute(
        "SELECT id, discovered_date, company, website, hq_region, focus_area, "
        "contact_email, route_source_url, status, brochure_attached, sent_at, notes, next_action "
        "FROM prospects ORDER BY id DESC"
    ).fetchall()
    tmp_path = CSV_PATH.with_suffix(".csv.tmp")
    with tmp_path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        writer.writerow(CSV_COLUMNS)
        for r in rows:
            writer.writerow([r[col] for col in CSV_COLUMNS])
    tmp_path.replace(CSV_PATH)
    # Read-back verification
    with CSV_PATH.open("r", newline="", encoding="utf-8") as fh:
        count = sum(1 for _ in csv.reader(fh)) - 1
    if count != len(rows):
        raise RuntimeError(f"CSV read-back mismatch: expected {len(rows)}, got {count}")
    return count


def get_flag(conn: sqlite3.Connection, key: str, default: str = "") -> str:
    row = conn.execute("SELECT value FROM state WHERE key = ?", (key,)).fetchone()
    return row["value"] if row else default


def set_flag(conn: sqlite3.Connection, key: str, value: str) -> None:
    conn.execute(
        "INSERT INTO state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        (key, value),
    )
    conn.commit()


def is_suppressed(conn: sqlite3.Connection, email_addr: str) -> bool:
    if not email_addr:
        return False
    row = conn.execute(
        "SELECT 1 FROM suppressions WHERE lower(email) = lower(?)",
        (email_addr.strip(),),
    ).fetchone()
    return row is not None


def add_suppression(conn: sqlite3.Connection, email_addr: str, reason: str) -> None:
    if not email_addr:
        return
    conn.execute(
        "INSERT INTO suppressions (email, reason, created_at) VALUES (?, ?, ?) "
        "ON CONFLICT(email) DO UPDATE SET reason = excluded.reason",
        (email_addr.strip().lower(), reason, utc_now_iso()),
    )
    conn.commit()


def normalize_domain(url: str) -> str:
    clean = url.strip().lower().replace("https://", "").replace("http://", "")
    clean = clean.split("/")[0].removeprefix("www.")
    return clean


def prospect_exists(conn: sqlite3.Connection, website: str, email_addr: str = "") -> bool:
    dom = normalize_domain(website)
    rows = conn.execute("SELECT website, contact_email FROM prospects").fetchall()
    for r in rows:
        if normalize_domain(r["website"]) == dom:
            return True
        if email_addr and r["contact_email"].strip().lower() == email_addr.strip().lower():
            return True
    return False


def count_qualified_today(conn: sqlite3.Connection) -> int:
    row = conn.execute(
        "SELECT COUNT(*) AS c FROM prospects WHERE discovered_date = ?",
        (utc_today(),),
    ).fetchone()
    return int(row["c"]) if row else 0


def count_sent_today(conn: sqlite3.Connection) -> int:
    today = utc_today()
    row = conn.execute(
        "SELECT COUNT(*) AS c FROM prospects WHERE sent_at LIKE ?",
        (f"{today}%",),
    ).fetchone()
    return int(row["c"]) if row else 0
