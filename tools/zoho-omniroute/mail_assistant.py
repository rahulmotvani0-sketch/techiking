#!/usr/bin/env python3
"""
Zoho Mail + OmniRoute AI Assistant for hello@techiking.com.

Reads inbox messages via Zoho IMAP, classifies/summarizes/drafts replies
using a local or remote OmniRoute OpenAI-compatible endpoint, and saves
drafts directly to Zoho Mail Drafts (or sends when --send is explicitly set).
"""

from __future__ import annotations

import argparse
import email
import imaplib
import json
import os
import smtplib
import ssl
import sys
import urllib.error
import urllib.request
from email.header import decode_header
from email.message import EmailMessage
from email.utils import parseaddr
from pathlib import Path

DEFAULT_ENV_PATH = Path(__file__).resolve().parent / ".env"
DRAFTS_DIR = Path(__file__).resolve().parent / "drafts"

TECHIKING_SYSTEM_PROMPT = """You are an engineering outreach assistant for Techiking (https://techiking.com, hello@techiking.com), the sister and outbound engineering brand of ALTechnovations (https://altechnovations.com).
Core pillars:
1. DevOps, Cloud & SRE (AWS/Azure/GCP, Kubernetes, Terraform, CI/CD, 90-day transformation, 30-50% FinOps savings)
2. DevSecOps & OWASP VAPT (SonarQube, Snyk, Trivy, Vault, ISO 27001-aligned delivery)
3. AI & Automation (applied ML, RAG, AIOps with human-in-the-loop guardrails, backed by AITechnovations & ClyqForge.ai)
4. Web, Mobile & Full-Stack Product Engineering (Next.js, TypeScript, Node/Python, 100% client-owned code & IaC)

Write concise, senior-to-senior B2B emails (<130 words). Never use hype or fluff. Offer a 15-minute technical discovery call."""


def load_dotenv(env_path: Path = DEFAULT_ENV_PATH) -> None:
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


def get_config() -> dict[str, str]:
    return {
        "zoho_email": os.environ.get("ZOHO_EMAIL", "hello@techiking.com").strip(),
        "zoho_password": os.environ.get("ZOHO_APP_PASSWORD", "").strip(),
        "imap_host": os.environ.get("ZOHO_IMAP_HOST", "imap.zoho.in").strip(),
        "imap_port": os.environ.get("ZOHO_IMAP_PORT", "993").strip(),
        "smtp_host": os.environ.get("ZOHO_SMTP_HOST", "smtp.zoho.in").strip(),
        "smtp_port": os.environ.get("ZOHO_SMTP_PORT", "465").strip(),
        "drafts_folder": os.environ.get("ZOHO_DRAFTS_FOLDER", "Drafts").strip(),
        "omniroute_url": os.environ.get("OMNIROUTE_BASE_URL", "http://localhost:20128/v1").rstrip("/"),
        "omniroute_key": os.environ.get("OMNIROUTE_API_KEY", "").strip(),
        "omniroute_model": os.environ.get("OMNIROUTE_MODEL", "auto").strip(),
    }


def omniroute_request(cfg: dict[str, str], path: str, payload: dict | None = None) -> dict:
    url = f"{cfg['omniroute_url']}{path}"
    headers = {"Content-Type": "application/json", "Accept": "application/json"}
    if cfg["omniroute_key"]:
        headers["Authorization"] = f"Bearer {cfg['omniroute_key']}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"OmniRoute HTTP {exc.code} at {url}: {body}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Cannot reach OmniRoute at {url}: {exc.reason}") from exc


def ask_omniroute(cfg: dict[str, str], prompt: str, system: str = TECHIKING_SYSTEM_PROMPT) -> str:
    resp = omniroute_request(
        cfg,
        "/chat/completions",
        {
            "model": cfg["omniroute_model"],
            "messages": [
                {"role": "system", "content": system},
                {"role": "user", "content": prompt},
            ],
            "temperature": 0.4,
        },
    )
    choices = resp.get("choices") or []
    if not choices:
        raise RuntimeError(f"OmniRoute returned no choices: {resp}")
    return (choices[0].get("message", {}).get("content") or "").strip()


def decode_mime_header(value: str | None) -> str:
    if not value:
        return ""
    parts = []
    for chunk, charset in decode_header(value):
        if isinstance(chunk, bytes):
            parts.append(chunk.decode(charset or "utf-8", errors="replace"))
        else:
            parts.append(chunk)
    return "".join(parts)


def extract_text_body(msg: email.message.Message) -> str:
    if msg.is_multipart():
        for part in msg.walk():
            ctype = part.get_content_type()
            disp = str(part.get("Content-Disposition") or "")
            if ctype == "text/plain" and "attachment" not in disp:
                payload = part.get_payload(decode=True) or b""
                charset = part.get_content_charset() or "utf-8"
                return payload.decode(charset, errors="replace").strip()
    else:
        payload = msg.get_payload(decode=True) or b""
        charset = msg.get_content_charset() or "utf-8"
        return payload.decode(charset, errors="replace").strip()
    return ""


def connect_imap(cfg: dict[str, str]) -> imaplib.IMAP4_SSL:
    if not cfg["zoho_password"]:
        raise RuntimeError("ZOHO_APP_PASSWORD is missing. Set it in tools/zoho-omniroute/.env")
    imap = imaplib.IMAP4_SSL(cfg["imap_host"], int(cfg["imap_port"]))
    imap.login(cfg["zoho_email"], cfg["zoho_password"])
    return imap


def fetch_messages(cfg: dict[str, str], limit: int, unread_only: bool) -> list[dict[str, str]]:
    imap = connect_imap(cfg)
    try:
        imap.select("INBOX")
        criteria = "UNSEEN" if unread_only else "ALL"
        status, data = imap.search(None, criteria)
        if status != "OK" or not data or not data[0]:
            return []
        ids = data[0].split()[-limit:]
        results: list[dict[str, str]] = []
        for msg_id in reversed(ids):
            st, msg_data = imap.fetch(msg_id, "(RFC822)")
            if st != "OK" or not msg_data:
                continue
            raw_bytes = msg_data[0][1]
            parsed = email.message_from_bytes(raw_bytes)
            sender_name, sender_addr = parseaddr(decode_mime_header(parsed.get("From")))
            results.append(
                {
                    "id": msg_id.decode("utf-8", errors="ignore"),
                    "from_name": sender_name or sender_addr,
                    "from_email": sender_addr,
                    "subject": decode_mime_header(parsed.get("Subject")),
                    "date": parsed.get("Date", ""),
                    "message_id": parsed.get("Message-ID", ""),
                    "body": extract_text_body(parsed)[:2500],
                }
            )
        return results
    finally:
        imap.logout()


def build_email(
    from_email: str,
    to_email: str,
    subject: str,
    body: str,
    in_reply_to: str = "",
) -> EmailMessage:
    msg = EmailMessage()
    msg["From"] = f"Techiking <{from_email}>"
    msg["To"] = to_email
    msg["Subject"] = subject
    if in_reply_to:
        msg["In-Reply-To"] = in_reply_to
        msg["References"] = in_reply_to
    msg.set_content(body)
    return msg


def save_zoho_draft(cfg: dict[str, str], msg: EmailMessage) -> None:
    imap = connect_imap(cfg)
    try:
        status, _ = imap.append(cfg["drafts_folder"], "\\Draft", None, msg.as_bytes())
        if status != "OK":
            raise RuntimeError(f"Failed to append draft to '{cfg['drafts_folder']}': {status}")
    finally:
        imap.logout()


def save_local_draft(to_email: str, subject: str, body: str) -> Path:
    DRAFTS_DIR.mkdir(parents=True, exist_ok=True)
    safe_name = "".join(c if c.isalnum() or c in "-_" else "_" for c in to_email)[:40]
    draft_path = DRAFTS_DIR / f"{safe_name}.txt"
    draft_path.write_text(f"To: {to_email}\nSubject: {subject}\n\n{body}\n", encoding="utf-8")
    return draft_path


def send_zoho_email(cfg: dict[str, str], msg: EmailMessage) -> None:
    if not cfg["zoho_password"]:
        raise RuntimeError("ZOHO_APP_PASSWORD is missing. Set it in tools/zoho-omniroute/.env")
    ctx = ssl.create_default_context()
    with smtplib.SMTP_SSL(cfg["smtp_host"], int(cfg["smtp_port"]), context=ctx) as server:
        server.login(cfg["zoho_email"], cfg["zoho_password"])
        server.send_message(msg)


def cmd_models(cfg: dict[str, str]) -> int:
    data = omniroute_request(cfg, "/models")
    models = data.get("data") or []
    print(f"OmniRoute ({cfg['omniroute_url']}) models: {len(models)}")
    for item in models[:40]:
        print(f" - {item.get('id')}")
    return 0


def cmd_inbox(cfg: dict[str, str], limit: int, unread_only: bool) -> int:
    messages = fetch_messages(cfg, limit=limit, unread_only=unread_only)
    if not messages:
        print("No matching emails found.")
        return 0
    for item in messages:
        prompt = (
            f"Classify intent (Interested / Question / Referral / Not Interested / Automated) "
            f"and summarize in 2 short bullets:\n\n"
            f"From: {item['from_name']} <{item['from_email']}>\n"
            f"Subject: {item['subject']}\n\n{item['body']}"
        )
        summary = ask_omniroute(cfg, prompt)
        print(f"\n[{item['id']}] {item['subject']} — {item['from_email']} ({item['date']})")
        print(summary)
    return 0


def cmd_draft_replies(cfg: dict[str, str], limit: int) -> int:
    messages = fetch_messages(cfg, limit=limit, unread_only=True)
    if not messages:
        print("No unread emails to draft replies for.")
        return 0
    for item in messages:
        if not item["from_email"] or "no-reply" in item["from_email"].lower():
            continue
        prompt = (
            f"Draft a helpful, concise reply from hello@techiking.com to this email.\n"
            f"Return ONLY the email body text (no subject line).\n\n"
            f"From: {item['from_name']} <{item['from_email']}>\n"
            f"Subject: {item['subject']}\n\n{item['body']}"
        )
        reply_body = ask_omniroute(cfg, prompt)
        subject = item["subject"] if item["subject"].lower().startswith("re:") else f"Re: {item['subject']}"
        msg = build_email(cfg["zoho_email"], item["from_email"], subject, reply_body, item["message_id"])
        save_zoho_draft(cfg, msg)
        print(f"[DRAFT SAVED] To: {item['from_email']} | Subject: {subject}")
    return 0


def cmd_cold_draft(cfg: dict[str, str], to: str, company: str, role: str, pillar: str, send: bool) -> int:
    prompt = (
        f"Write a personalized cold outreach email.\n"
        f"Target: {role} at {company}\n"
        f"Pillar focus: {pillar}\n"
        f"Format strictly as:\nSUBJECT: <short subject>\n---\n<email body under 120 words, including a polite opt-out line>"
    )
    output = ask_omniroute(cfg, prompt)
    if "---" in output and "SUBJECT:" in output:
        head, body = output.split("---", 1)
        subject = head.replace("SUBJECT:", "").strip()
        body = body.strip()
    else:
        subject = f"Quick question for {company}"
        body = output.strip()

    msg = build_email(cfg["zoho_email"], to, subject, body)
    if send:
        send_zoho_email(cfg, msg)
        print(f"[SENT via SMTP] To: {to} | Subject: {subject}")
    else:
        try:
            save_zoho_draft(cfg, msg)
            print(f"[ZOHO DRAFT SAVED] To: {to} | Subject: {subject}")
        except Exception:  # noqa: BLE001
            draft_path = save_local_draft(to, subject, body)
            print(f"[LOCAL DRAFT SAVED] {draft_path} (Zoho Free plan blocks IMAP drafts; pass --send to send via SMTP)")
    print("\n" + body)
    return 0


def cmd_reply_text(cfg: dict[str, str], to: str, subject: str, text: str, file_path: str, send: bool) -> int:
    source_text = Path(file_path).read_text(encoding="utf-8") if file_path else text
    if not source_text.strip():
        raise RuntimeError("Provide --text or --file with the incoming email content.")
    prompt = (
        f"Draft a helpful, concise reply from hello@techiking.com to this email.\n"
        f"Return ONLY the email body text (no subject line).\n\n"
        f"From: {to}\nSubject: {subject}\n\n{source_text[:3000]}"
    )
    reply_body = ask_omniroute(cfg, prompt)
    reply_subject = subject if subject.lower().startswith("re:") else f"Re: {subject}"
    msg = build_email(cfg["zoho_email"], to, reply_subject, reply_body)
    if send:
        send_zoho_email(cfg, msg)
        print(f"[SENT via SMTP] To: {to} | Subject: {reply_subject}")
    else:
        draft_path = save_local_draft(to, reply_subject, reply_body)
        print(f"[LOCAL DRAFT SAVED] {draft_path} (pass --send to send via SMTP)")
    print("\n" + reply_body)
    return 0


def main() -> int:
    load_dotenv()
    cfg = get_config()

    parser = argparse.ArgumentParser(description="Zoho Mail + OmniRoute AI Assistant")
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("models", help="List available OmniRoute models")

    p_inbox = sub.add_parser("inbox", help="Summarize & classify recent Zoho inbox emails")
    p_inbox.add_argument("--limit", type=int, default=5)
    p_inbox.add_argument("--all", action="store_true", help="Include read emails")

    p_replies = sub.add_parser("draft-replies", help="Draft AI replies in Zoho Drafts for unread emails")
    p_replies.add_argument("--limit", type=int, default=5)

    p_cold = sub.add_parser("cold-draft", help="Generate a cold email via OmniRoute and save to Zoho Drafts")
    p_cold.add_argument("--to", required=True)
    p_cold.add_argument("--company", required=True)
    p_cold.add_argument("--role", default="Engineering Leader")
    p_cold.add_argument("--pillar", default="DevOps, Cloud & DevSecOps")
    p_cold.add_argument("--send", action="store_true", help="Send immediately instead of saving draft")

    p_reply = sub.add_parser("reply-text", help="Draft/send AI reply from pasted email text (no IMAP needed)")
    p_reply.add_argument("--to", required=True)
    p_reply.add_argument("--subject", required=True)
    p_reply.add_argument("--text", default="")
    p_reply.add_argument("--file", default="", help="Path to text file containing incoming email")
    p_reply.add_argument("--send", action="store_true", help="Send immediately via SMTP")

    args = parser.parse_args()
    try:
        if args.command == "models":
            return cmd_models(cfg)
        if args.command == "inbox":
            return cmd_inbox(cfg, limit=args.limit, unread_only=not args.all)
        if args.command == "draft-replies":
            return cmd_draft_replies(cfg, limit=args.limit)
        if args.command == "cold-draft":
            return cmd_cold_draft(cfg, args.to, args.company, args.role, args.pillar, args.send)
        if args.command == "reply-text":
            return cmd_reply_text(cfg, args.to, args.subject, args.text, args.file, args.send)
    except Exception as exc:  # noqa: BLE001
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
