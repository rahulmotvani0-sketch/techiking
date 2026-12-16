# Zoho Mail + OmniRoute AI Assistant (`hello@techiking.com`)

Self-hosted Python 3 CLI (zero extra pip packages) connecting **Zoho Mail India** (`imap.zoho.in` / `smtp.zoho.in`) with your **OmniRoute** AI gateway (`http://localhost:20128/v1`).

## Setup (2 Minutes)

1. **Generate a Zoho App Password:**
   - Enable IMAP in Zoho Mail (`https://mail.zoho.in` → Settings → Mail Accounts → IMAP).
   - Create an App Password at `https://accounts.zoho.in` → Security → App Passwords.
2. **Create `.env`:**
   ```bash
   cp tools/zoho-omniroute/.env.example tools/zoho-omniroute/.env
   ```
   Set `ZOHO_APP_PASSWORD` (and `OMNIROUTE_MODEL` / `OMNIROUTE_API_KEY` if configured).
3. **Start OmniRoute:**
   ```bash
   omniroute
   ```

## Commands

```bash
# Start local Web UI at http://127.0.0.1:8787
python3 tools/zoho-omniroute/web_ui.py

# Run one hourly prospecting & outreach iteration (attaches AL Technovations Brochure.pdf)
python3 tools/zoho-omniroute/automation.py run --max-new 4 --max-send 3

# Dry run (discover & qualify only, no SMTP sends)
python3 tools/zoho-omniroute/automation.py run --max-new 2 --dry-run

# Check daily tally & tracker status
python3 tools/zoho-omniroute/automation.py status

# Suppress / opt-out an email
python3 tools/zoho-omniroute/automation.py suppress --email user@company.com --reason "opt-out"

# Hourly cron (runs every hour, never self-disables)
# 0 * * * * cd /home/rahul/PROJECT'S/techiking && /usr/bin/python3 tools/zoho-omniroute/automation.py run >> tools/zoho-omniroute/cron.log 2>&1

# List available models from OmniRoute
python3 tools/zoho-omniroute/mail_assistant.py models

# Summarize & classify unread inbox emails
python3 tools/zoho-omniroute/mail_assistant.py inbox --limit 5

# Draft AI replies into Zoho Mail Drafts for review
python3 tools/zoho-omniroute/mail_assistant.py draft-replies --limit 5

# Generate a personalized cold email and save to Zoho Drafts
python3 tools/zoho-omniroute/mail_assistant.py cold-draft \
  --to founder@example.com \
  --company "Example Corp" \
  --role "CTO" \
  --pillar "DevOps & FinOps"
```

Pass `--send` on `cold-draft` only when you want to send immediately instead of saving a draft.
