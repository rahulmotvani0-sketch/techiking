#!/usr/bin/env python3
"""
Local Web UI for Techiking Zoho Mail + OmniRoute AI Assistant.
Runs on http://127.0.0.1:8787 with zero external dependencies.
"""

from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mail_assistant as ma  # noqa: E402

HISTORY_PATH = Path(__file__).resolve().parent / "history.json"

HTML_PAGE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Techiking // Local Zoho + OmniRoute Studio</title>
  <style>
    :root { --bg:#0b1020; --card:#12192e; --line:#232e4d; --text:#eef2ff; --dim:#94a3b8; --accent:#3659e3; --teal:#078b79; }
    * { box-sizing: border-box; font-family: Inter, system-ui, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); padding: 24px; }
    .wrap { max-width: 1080px; margin: 0 auto; }
    header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; border-bottom: 1px solid var(--line); padding-bottom: 16px; }
    h1 { margin: 0; font-size: 20px; }
    .badge { font-family: monospace; font-size: 12px; color: #7dd3fc; background: #172554; padding: 6px 10px; border-radius: 8px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
    @media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
    .card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 18px; }
    label { display: block; font-size: 12px; color: var(--dim); margin: 10px 0 4px; text-transform: uppercase; letter-spacing: .06em; }
    input, select, textarea { width: 100%; background: #080d1a; color: var(--text); border: 1px solid var(--line); border-radius: 8px; padding: 9px 11px; font-size: 14px; }
    textarea { min-height: 130px; resize: vertical; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
    button { border: 0; border-radius: 8px; padding: 10px 15px; font-weight: 600; cursor: pointer; font-size: 13px; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-send { background: var(--teal); color: #fff; }
    .btn-ghost { background: #1e293b; color: var(--text); }
    .status { margin-top: 12px; font-family: monospace; font-size: 12px; color: #a7f3d0; min-height: 18px; }
    .err { color: #fca5a5; }
    .history-item { border-top: 1px solid var(--line); padding: 10px 0; font-size: 13px; }
    .history-item:first-child { border-top: 0; }
  </style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1>TECHI/KING — Local Mail &amp; OmniRoute Studio</h1>
      <div style="font-size:13px;color:var(--dim);margin-top:4px;">Sender: <code id="sender">...</code> · Router: <code id="router">...</code></div>
    </div>
    <div style="display:flex;gap:8px;align-items:center;">
      <label for="model" style="margin:0;">Model:</label>
      <select id="model" style="width:220px;"></select>
    </div>
  </header>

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
      <textarea id="outBody" style="min-height:190px;" placeholder="Generated email appears here..."></textarea>
      <div class="actions">
        <button class="btn-ghost" type="button" onclick="saveDraft()">Save Local Draft</button>
        <button class="btn-send" type="button" onclick="sendEmail()">Send via Zoho SMTP</button>
      </div>
      <div id="sendStatus" class="status"></div>
    </section>
  </div>

  <section class="card" style="margin-top:20px;">
    <h2 style="margin:0 0 10px;font-size:16px;">Local Activity Log</h2>
    <div id="history">Loading...</div>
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
  loadHistory();
}

async function loadHistory() {
  const res = await fetch('/api/history');
  const items = await res.json();
  const el = document.getElementById('history');
  if (!items.length) { el.innerHTML = '<div style="color:var(--dim);font-size:13px;">No drafts or sent emails yet.</div>'; return; }
  el.innerHTML = items.slice().reverse().slice(0, 15).map(i =>
    `<div class="history-item"><strong>[${i.action}]</strong> To: <code>${i.to}</code> · ${i.subject} <span style="color:var(--dim);">(${i.at})</span></div>`
  ).join('');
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
  loadHistory();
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

        if self.path == "/api/history":
            items = []
            if HISTORY_PATH.exists():
                try:
                    items = json.loads(HISTORY_PATH.read_text(encoding="utf-8"))
                except json.JSONDecodeError:
                    items = []
            self._json(200, items)
            return

        self._json(404, {"error": "Not found"})

    def do_POST(self) -> None:  # noqa: N802
        ma.load_dotenv()
        cfg = ma.get_config()
        try:
            body = self._read_json()
            if body.get("model"):
                cfg["omniroute_model"] = str(body["model"]).strip()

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
    host = "127.0.0.1"
    port = 8787
    server = ThreadingHTTPServer((host, port), Handler)
    print(f"Techiking Local Mail + OmniRoute Studio running at http://{host}:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
