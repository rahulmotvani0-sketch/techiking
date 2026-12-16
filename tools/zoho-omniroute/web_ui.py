#!/usr/bin/env python3
"""
Local Web UI + Built-in Hourly Automation for Techiking Zoho Mail + OmniRoute.
Runs on http://127.0.0.1:8787 with zero external dependencies.
"""

from __future__ import annotations

import json
import os
import sys
import threading
import time
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import automation as auto  # noqa: E402
import mail_assistant as ma  # noqa: E402
import tracker as tr  # noqa: E402

HISTORY_PATH = Path(__file__).resolve().parent / "history.json"
RUN_LOCK = threading.Lock()
SCHEDULER_STATE = {
    "enabled": True,
    "interval_sec": 3600,
    "running": False,
    "last_run_at": "",
    "last_error": "",
}


def execute_automation_once(max_new: int = 4, max_send: int = 3, dry_run: bool = False) -> None:
    if not RUN_LOCK.acquire(blocking=False):
        return
    SCHEDULER_STATE["running"] = True
    SCHEDULER_STATE["last_error"] = ""
    try:
        auto.cmd_run(max_new=max_new, max_send=max_send, dry_run=dry_run)
        SCHEDULER_STATE["last_run_at"] = tr.utc_now_iso()
    except Exception as exc:  # noqa: BLE001
        SCHEDULER_STATE["last_error"] = str(exc)
    finally:
        SCHEDULER_STATE["running"] = False
        RUN_LOCK.release()


def scheduler_loop() -> None:
    # Wait briefly on startup, then run every interval_sec while enabled
    time.sleep(5)
    while True:
        if SCHEDULER_STATE["enabled"]:
            execute_automation_once()
        time.sleep(SCHEDULER_STATE["interval_sec"])


HTML_PAGE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Techiking // Local Zoho + OmniRoute Studio</title>
  <style>
    :root { --bg:#0b1020; --card:#12192e; --line:#232e4d; --text:#eef2ff; --dim:#94a3b8; --accent:#3659e3; --teal:#078b79; --warn:#b45309; }
    * { box-sizing: border-box; font-family: Inter, system-ui, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); padding: 24px; }
    .wrap { max-width: 1180px; margin: 0 auto; }
    header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; border-bottom: 1px solid var(--line); padding-bottom: 16px; }
    h1 { margin: 0; font-size: 20px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
    .card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 18px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-top: 18px; }
    .stat { background: #080d1a; border: 1px solid var(--line); border-radius: 10px; padding: 12px; }
    .stat small { display: block; color: var(--dim); font-size: 11px; text-transform: uppercase; }
    .stat strong { display: block; margin-top: 4px; font-size: 18px; }
    label { display: block; font-size: 12px; color: var(--dim); margin: 10px 0 4px; text-transform: uppercase; letter-spacing: .06em; }
    input, select, textarea { width: 100%; background: #080d1a; color: var(--text); border: 1px solid var(--line); border-radius: 8px; padding: 9px 11px; font-size: 14px; }
    textarea { min-height: 120px; resize: vertical; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
    button { border: 0; border-radius: 8px; padding: 9px 14px; font-weight: 600; cursor: pointer; font-size: 13px; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-send { background: var(--teal); color: #fff; }
    .btn-warn { background: var(--warn); color: #fff; }
    .btn-ghost { background: #1e293b; color: var(--text); }
    .status { margin-top: 10px; font-family: monospace; font-size: 12px; color: #a7f3d0; min-height: 18px; }
    .err { color: #fca5a5; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--line); vertical-align: top; }
    th { color: var(--dim); font-size: 11px; text-transform: uppercase; }
    .pill { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 11px; font-family: monospace; background: #1e293b; }
  </style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1>TECHI/KING — Local Mail, Automation &amp; OmniRoute Studio</h1>
      <div style="font-size:13px;color:var(--dim);margin-top:4px;">Sender: <code id="sender">...</code> · Router: <code id="router">...</code></div>
    </div>
    <div style="display:flex;gap:8px;align-items:center;">
      <label for="model" style="margin:0;">Model:</label>
      <select id="model" style="width:220px;"></select>
    </div>
  </header>

  <!-- Automation Control Panel -->
  <section class="card" style="margin-top:20px;">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <h2 style="margin:0;font-size:16px;">Hourly Prospecting &amp; Outreach Automation</h2>
        <div id="schedMeta" style="font-size:12px;color:var(--dim);margin-top:4px;">Loading...</div>
      </div>
      <div class="actions" style="margin:0;">
        <button class="btn-primary" type="button" onclick="runAutomation(false)">Run Now (Live Send)</button>
        <button class="btn-ghost" type="button" onclick="runAutomation(true)">Run Dry-Run</button>
        <button id="toggleBtn" class="btn-ghost" type="button" onclick="toggleScheduler()">Toggle Hourly</button>
        <button id="resumeBtn" class="btn-warn" type="button" style="display:none;" onclick="resumeSends()">Resume Sends</button>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><small>Qualified Today</small><strong id="stQual">0 / 10</strong></div>
      <div class="stat"><small>Sent Today</small><strong id="stSent">0 / 15</strong></div>
      <div class="stat"><small>Total Tracker</small><strong id="stTotal">0</strong></div>
      <div class="stat"><small>Brochure PDF</small><strong id="stBrochure">...</strong></div>
      <div class="stat"><small>Hourly Loop</small><strong id="stLoop">ON</strong></div>
    </div>
    <div id="autoStatus" class="status"></div>
  </section>

  <!-- Manual Composer + Reply Assistant -->
  <div class="grid">
    <section class="card">
      <div style="display:flex;gap:8px;margin-bottom:8px;">
        <button class="btn-primary" type="button" onclick="setMode('cold')">Cold Outreach</button>
        <button class="btn-ghost" type="button" onclick="setMode('reply')">Reply to Email</button>
      </div>

      <div id="coldFields">
        <div class="row">
          <div><label for="to">Recipient Email</label><input id="to" placeholder="cto@company.com" /></div>
          <div><label for="company">Company</label><input id="company" placeholder="Acme Corp" /></div>
        </div>
        <div class="row">
          <div><label for="role">Role</label><input id="role" value="CTO / VP Engineering" /></div>
          <div><label for="pillar">Pillar</label>
            <select id="pillar">
              <option>DevOps, Cloud & DevSecOps</option>
              <option>Cloud Cost Optimization (FinOps)</option>
              <option>VAPT & ISO 27001 Readiness</option>
              <option>AI & Automation Systems</option>
              <option>Web & Full-Stack Product Engineering</option>
            </select>
          </div>
        </div>
      </div>

      <div id="replyFields" style="display:none;">
        <div class="row">
          <div><label for="rTo">From (Prospect Email)</label><input id="rTo" placeholder="prospect@company.com" /></div>
          <div><label for="rSubj">Original Subject</label><input id="rSubj" placeholder="Re: Cloud migration" /></div>
        </div>
        <label for="rIncoming">Paste Incoming Email</label>
        <textarea id="rIncoming" placeholder="Paste the prospect email you want OmniRoute to reply to..."></textarea>
      </div>

      <div class="actions">
        <button class="btn-primary" type="button" onclick="generateDraft()">Generate with OmniRoute</button>
      </div>
      <div id="genStatus" class="status"></div>
    </section>

    <section class="card">
      <h2 style="margin:0 0 8px;font-size:16px;">Draft Preview &amp; Zoho SMTP Send</h2>
      <label for="outTo">To</label>
      <input id="outTo" placeholder="recipient@company.com" />
      <label for="outSubject">Subject</label>
      <input id="outSubject" placeholder="Subject line" />
      <label for="outBody">Body</label>
      <textarea id="outBody" style="min-height:170px;" placeholder="Generated email appears here..."></textarea>
      <div class="actions">
        <button class="btn-ghost" type="button" onclick="saveDraft()">Save Local Draft</button>
        <button class="btn-send" type="button" onclick="sendEmail()">Send via Zoho SMTP</button>
      </div>
      <div id="sendStatus" class="status"></div>
    </section>
  </div>

  <!-- Master Tracker -->
  <section class="card" style="margin-top:20px;overflow-x:auto;">
    <h2 style="margin:0;font-size:16px;">Master Tracker (<code>master_tracker.csv</code>)</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th><th>Company</th><th>HQ</th><th>Focus</th><th>Email / Route</th><th>Status</th><th>Brochure</th><th>Next Action</th>
        </tr>
      </thead>
      <tbody id="trackerBody"><tr><td colspan="8">Loading...</td></tr></tbody>
    </table>
  </section>
</div>

<script>
let mode = 'cold';
function setMode(m) {
  mode = m;
  document.getElementById('coldFields').style.display = m === 'cold' ? 'block' : 'none';
  document.getElementById('replyFields').style.display = m === 'reply' ? 'block' : 'none';
}

async function init() {
  const res = await fetch('/api/info');
  const data = await res.json();
  document.getElementById('sender').textContent = data.email;
  document.getElementById('router').textContent = data.omniroute_url;
  const sel = document.getElementById('model');
  (data.models || ['auto']).forEach(m => {
    const opt = document.createElement('option');
    opt.value = m; opt.textContent = m;
    if (m === data.default_model) opt.selected = true;
    sel.appendChild(opt);
  });
  await refreshTracker();
  setInterval(refreshTracker, 15000);
}

async function refreshTracker() {
  const res = await fetch('/api/tracker');
  const d = await res.json();
  document.getElementById('stQual').textContent = `${d.qualified_today} / ${d.daily_lead_target}`;
  document.getElementById('stSent').textContent = `${d.sent_today} / ${d.daily_send_limit}`;
  document.getElementById('stTotal').textContent = d.total_rows;
  document.getElementById('stBrochure').textContent = d.brochure_ok ? 'Verified' : 'MISSING';
  document.getElementById('stLoop').textContent = d.scheduler.running ? 'RUNNING' : (d.scheduler.enabled ? 'ON (1h)' : 'OFF');
  document.getElementById('toggleBtn').textContent = d.scheduler.enabled ? 'Pause Hourly Loop' : 'Enable Hourly Loop';
  document.getElementById('resumeBtn').style.display = d.send_paused ? 'inline-block' : 'none';
  document.getElementById('schedMeta').textContent =
    `Last run: ${d.scheduler.last_run_at || 'never'}` + (d.send_paused ? ` · PAUSED: ${d.pause_reason}` : '');

  const tbody = document.getElementById('trackerBody');
  if (!d.prospects.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="color:var(--dim);">No prospects recorded yet.</td></tr>';
    return;
  }
  tbody.innerHTML = d.prospects.map(p => `
    <tr>
      <td>${p.discovered_date}</td>
      <td><a href="${p.website}" target="_blank" style="color:#93c5fd;">${p.company}</a></td>
      <td>${p.hq_region}</td>
      <td>${p.focus_area}</td>
      <td>${p.contact_email || '<span style="color:var(--dim);">none published</span>'}</td>
      <td><span class="pill">${p.status}</span></td>
      <td>${p.brochure_attached ? 'Yes' : 'No'}</td>
      <td>${p.next_action}</td>
    </tr>
  `).join('');
}

async function runAutomation(dryRun) {
  const st = document.getElementById('autoStatus');
  st.className = 'status';
  st.textContent = dryRun ? 'Started dry-run iteration in background...' : 'Started live hourly iteration in background...';
  await fetch('/api/automation/run', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ dry_run: dryRun }) });
  setTimeout(refreshTracker, 3000);
}

async function toggleScheduler() {
  await fetch('/api/automation/toggle', { method: 'POST' });
  refreshTracker();
}

async function resumeSends() {
  await fetch('/api/automation/resume', { method: 'POST' });
  refreshTracker();
}

async function generateDraft() {
  const st = document.getElementById('genStatus');
  st.className = 'status'; st.textContent = 'Generating with OmniRoute...';
  const payload = mode === 'cold' ? {
    mode: 'cold',
    model: document.getElementById('model').value,
    to: document.getElementById('to').value,
    company: document.getElementById('company').value,
    role: document.getElementById('role').value,
    pillar: document.getElementById('pillar').value
  } : {
    mode: 'reply',
    model: document.getElementById('model').value,
    to: document.getElementById('rTo').value,
    subject: document.getElementById('rSubj').value,
    incoming: document.getElementById('rIncoming').value
  };
  const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
  const data = await res.json();
  if (!res.ok) { st.className = 'status err'; st.textContent = data.error || 'Error'; return; }
  document.getElementById('outTo').value = data.to;
  document.getElementById('outSubject').value = data.subject;
  document.getElementById('outBody').value = data.body;
  st.textContent = 'Draft generated.';
}

async function saveDraft() { await submitEmail(false); }
async function sendEmail() { await submitEmail(true); }

async function submitEmail(send) {
  const st = document.getElementById('sendStatus');
  st.className = 'status'; st.textContent = send ? 'Sending via Zoho SMTP...' : 'Saving draft...';
  const res = await fetch('/api/send', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({
      send,
      to: document.getElementById('outTo').value,
      subject: document.getElementById('outSubject').value,
      body: document.getElementById('outBody').value
    })
  });
  const data = await res.json();
  if (!res.ok) { st.className = 'status err'; st.textContent = data.error || 'Error'; return; }
  st.textContent = data.message;
}

init();
</script>
</body>
</html>
"""


def append_history(entry: dict) -> None:
    items = []
    if HISTORY_PATH.exists():
        try:
            items = json.loads(HISTORY_PATH.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            items = []
    items.append(entry)
    HISTORY_PATH.write_text(json.dumps(items[-100:], indent=2), encoding="utf-8")


class Handler(BaseHTTPRequestHandler):
    def _json(self, code: int, payload: object) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self) -> None:  # noqa: N802
        if self.path == "/":
            raw = HTML_PAGE.encode("utf-8")
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)
            return

        if self.path == "/api/info":
            ma.load_dotenv()
            cfg = ma.get_config()
            models = [cfg["omniroute_model"]]
            try:
                res = ma.omniroute_request(cfg, "/models")
                models = [m["id"] for m in (res.get("data") or []) if m.get("id")][:60] or models
            except Exception:  # noqa: BLE001
                pass
            self._json(200, {
                "email": cfg["zoho_email"],
                "omniroute_url": cfg["omniroute_url"],
                "default_model": cfg["omniroute_model"],
                "models": models,
            })
            return

        if self.path == "/api/tracker":
            conn = tr.get_conn()
            try:
                rows = [
                    dict(r)
                    for r in conn.execute(
                        "SELECT id, discovered_date, company, website, hq_region, focus_area, "
                        "contact_email, status, brochure_attached, sent_at, next_action "
                        "FROM prospects ORDER BY id DESC LIMIT 50"
                    ).fetchall()
                ]
                self._json(200, {
                    "qualified_today": tr.count_qualified_today(conn),
                    "sent_today": tr.count_sent_today(conn),
                    "daily_lead_target": 10,
                    "daily_send_limit": 15,
                    "total_rows": len(rows),
                    "send_paused": tr.get_flag(conn, "SEND_PAUSED", "0") == "1",
                    "pause_reason": tr.get_flag(conn, "PAUSE_REASON", ""),
                    "brochure_ok": auto.BROCHURE_PATH.exists(),
                    "scheduler": SCHEDULER_STATE,
                    "prospects": rows,
                })
            finally:
                conn.close()
            return

        self._json(404, {"error": "Not found"})

    def do_POST(self) -> None:  # noqa: N802
        ma.load_dotenv()
        cfg = ma.get_config()
        try:
            body = self._read_json()
            if body.get("model"):
                cfg["omniroute_model"] = str(body["model"]).strip()

            if self.path == "/api/automation/run":
                dry_run = bool(body.get("dry_run", False))
                threading.Thread(
                    target=execute_automation_once,
                    kwargs={"max_new": 4, "max_send": 3, "dry_run": dry_run},
                    daemon=True,
                ).start()
                self._json(200, {"started": True})
                return

            if self.path == "/api/automation/toggle":
                SCHEDULER_STATE["enabled"] = not SCHEDULER_STATE["enabled"]
                self._json(200, {"enabled": SCHEDULER_STATE["enabled"]})
                return

            if self.path == "/api/automation/resume":
                conn = tr.get_conn()
                tr.set_flag(conn, "SEND_PAUSED", "0")
                tr.set_flag(conn, "PAUSE_REASON", "")
                conn.close()
                self._json(200, {"resumed": True})
                return

            if self.path == "/api/generate":
                mode = body.get("mode", "cold")
                if mode == "cold":
                    to = str(body.get("to", "")).strip()
                    company = str(body.get("company", "")).strip() or "your team"
                    role = str(body.get("role", "")).strip() or "Engineering Leader"
                    pillar = str(body.get("pillar", "")).strip() or "DevOps, Cloud & DevSecOps"
                    prompt = (
                        f"Write a personalized cold outreach email.\n"
                        f"Target: {role} at {company}\nPillar: {pillar}\n"
                        f"Format strictly as:\nSUBJECT: <short subject>\n---\n<email body under 120 words with polite opt-out>"
                    )
                    out = ma.ask_omniroute(cfg, prompt)
                    if "---" in out and "SUBJECT:" in out:
                        head, mail_body = out.split("---", 1)
                        subject = head.replace("SUBJECT:", "").strip()
                        mail_body = mail_body.strip()
                    else:
                        subject = f"Quick question for {company}"
                        mail_body = out.strip()
                    self._json(200, {"to": to, "subject": subject, "body": mail_body})
                    return

                to = str(body.get("to", "")).strip()
                orig_subj = str(body.get("subject", "")).strip() or "Your inquiry"
                incoming = str(body.get("incoming", "")).strip()
                if not incoming:
                    self._json(400, {"error": "Paste incoming email text first."})
                    return
                prompt = (
                    f"Draft a helpful, concise reply from hello@techiking.com.\n"
                    f"Return ONLY the email body.\n\nFrom: {to}\nSubject: {orig_subj}\n\n{incoming[:3000]}"
                )
                reply_body = ma.ask_omniroute(cfg, prompt)
                subj = orig_subj if orig_subj.lower().startswith("re:") else f"Re: {orig_subj}"
                self._json(200, {"to": to, "subject": subj, "body": reply_body})
                return

            if self.path == "/api/send":
                to = str(body.get("to", "")).strip()
                subject = str(body.get("subject", "")).strip()
                mail_body = str(body.get("body", "")).strip()
                send_now = bool(body.get("send", False))
                if not to or not subject or not mail_body:
                    self._json(400, {"error": "To, Subject, and Body are required."})
                    return
                if send_now:
                    msg = ma.build_email(cfg["zoho_email"], to, subject, mail_body)
                    ma.send_zoho_email(cfg, msg)
                    append_history({
                        "action": "SENT",
                        "to": to,
                        "subject": subject,
                        "at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
                    })
                    self._json(200, {"message": f"Sent via Zoho SMTP to {to}."})
                    return

                path = ma.save_local_draft(to, subject, mail_body)
                append_history({
                    "action": "DRAFT",
                    "to": to,
                    "subject": subject,
                    "at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
                })
                self._json(200, {"message": f"Saved draft to {path.name}."})
                return

            self._json(404, {"error": "Not found"})
        except Exception as exc:  # noqa: BLE001
            self._json(500, {"error": str(exc)})


def main() -> None:
    threading.Thread(target=scheduler_loop, daemon=True).start()
    host = "127.0.0.1"
    port = int(os.environ.get("PORT", "8787"))
    server = ThreadingHTTPServer((host, port), Handler)
    print(f"Techiking Local Mail + Automation Studio running at http://{host}:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
