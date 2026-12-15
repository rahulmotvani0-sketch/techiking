"use client";

import { useMemo, useState, FormEvent } from "react";
import { Mail, Copy, Check, Send, AlertCircle, FileText } from "lucide-react";
import { SITE_CONTACT } from "@/data/siteContent";

const ENGAGEMENT_OPTIONS = [
  "Focused Workflow Workshop (2–3 Weeks)",
  "90-Day Transformation",
  "Embedded Engineering Pod",
  "OWASP VAPT & Security Audit",
];

const TIMELINE_OPTIONS = [
  "Immediate (This Week)",
  "Within 30 Days",
  "This Quarter (60–90 Days)",
  "Exploring / Benchmarking",
];

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("DevOps, Cloud & SRE");
  const [engagement, setEngagement] = useState(ENGAGEMENT_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<
    "none" | "endpoint" | "mailto" | "fallback"
  >("none");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const formattedBrief = useMemo(() => {
    return [
      `To: ${SITE_CONTACT.email}`,
      `Subject: [Techiking Inquiry] ${service} — ${name || "New Project"}`,
      "",
      `Name: ${name || "(Not provided)"}`,
      `Work Email: ${email || "(Not provided)"}`,
      `Primary Focus: ${service}`,
      `Engagement Model: ${engagement}`,
      `Target Timeline: ${timeline}`,
      "",
      "Project / Bottleneck Details:",
      message || "(Not provided)",
    ].join("\n");
  }, [name, email, service, engagement, timeline, message]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `[Techiking Inquiry] ${service} — ${name || "New Project"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Work Email: ${email}`,
        `Primary Focus: ${service}`,
        `Engagement Model: ${engagement}`,
        `Target Timeline: ${timeline}`,
        "",
        "Details:",
        message,
      ].join("\n")
    );
    return `mailto:${SITE_CONTACT.email}?subject=${subject}&body=${body}`;
  }, [name, email, service, engagement, timeline, message]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMsg(null);

    if (CONTACT_ENDPOINT) {
      setSubmitting(true);
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            service,
            engagement,
            timeline,
            message,
            source: "techiking.com",
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission returned HTTP ${res.status}`);
        }

        setSubmittedMode("endpoint");
      } catch (err) {
        const detail =
          err instanceof Error ? err.message : "Network request failed";
        setErrorMsg(
          `Direct submission could not complete (${detail}). Copy your inquiry brief below or send directly via ${SITE_CONTACT.email}.`
        );
        setSubmittedMode("fallback");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmittedMode("mailto");
    window.location.href = mailtoHref;
  };

  const showBriefPreview =
    submittedMode === "mailto" || submittedMode === "fallback";

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
            Direct Cold-Email &amp; Inquiry Desk
          </p>
          <h3 className="mt-2 text-xl font-bold text-white">
            Reply or reach us directly
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Got an email from{" "}
            <span className="font-mono text-white">{SITE_CONTACT.email}</span>?
            Reply directly in your inbox or send your scope here for a 15-minute
            technical discovery call.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-3.5 py-2 font-mono text-xs font-medium text-orange-200 transition hover:bg-orange-500/20"
            >
              <Mail className="h-3.5 w-3.5" />
              {SITE_CONTACT.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 text-sm text-slate-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-slate-400">Parent Group</span>
            <a
              href={SITE_CONTACT.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-white hover:text-orange-400"
            >
              ALTechnovations
            </a>
          </div>
          <div className="flex items-center justify-between border-b border-slate-800 py-3">
            <span className="text-slate-400">AI Studio</span>
            <a
              href={SITE_CONTACT.aiStudioUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-white hover:text-orange-400"
            >
              AITechnovations
            </a>
          </div>
          <div className="flex items-center justify-between pt-3">
            <span className="text-slate-400">Engineering Portfolio</span>
            <a
              href={SITE_CONTACT.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-white hover:text-orange-400"
            >
              rahul.techiking.com
            </a>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 lg:col-span-3"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              disabled={submitting}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Work Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={submitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-service"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Primary Focus
            </label>
            <select
              id="contact-service"
              name="service"
              disabled={submitting}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none disabled:opacity-60"
            >
              <option value="DevOps, Cloud & SRE">DevOps, Cloud &amp; SRE</option>
              <option value="VAPT, DevSecOps & Compliance">
                VAPT, DevSecOps &amp; Compliance
              </option>
              <option value="AI & Automation Systems">
                AI &amp; Automation Systems
              </option>
              <option value="Web, Mobile & Product Engineering">
                Web, Mobile &amp; Product Engineering
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-engagement"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Engagement Model
            </label>
            <select
              id="contact-engagement"
              name="engagement"
              disabled={submitting}
              value={engagement}
              onChange={(e) => setEngagement(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none disabled:opacity-60"
            >
              {ENGAGEMENT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="contact-timeline"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
          >
            Target Timeline
          </label>
          <select
            id="contact-timeline"
            name="timeline"
            disabled={submitting}
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none disabled:opacity-60"
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
          >
            Project or Bottleneck
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            disabled={submitting}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your stack, timeline, or audit target..."
            className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Sending..." : `Send to ${SITE_CONTACT.email}`}
          </button>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            {copiedBrief ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Inquiry Brief Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Inquiry Brief
              </>
            )}
          </button>
        </div>

        {submittedMode === "endpoint" && (
          <p
            role="status"
            className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
          >
            Inquiry received. Our engineering desk ({SITE_CONTACT.email}) will
            respond shortly.
          </p>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {showBriefPreview && (
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#060913] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                <FileText className="h-4 w-4 text-orange-400" />
                <span>
                  {submittedMode === "mailto"
                    ? `Email draft opened for ${SITE_CONTACT.email} — or copy/paste below:`
                    : "Fallback Inquiry Brief — copy or open in your mail client:"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-200 hover:border-slate-500 hover:text-white"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Inquiry Brief
                    </>
                  )}
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-md border border-orange-500/40 bg-orange-500/10 px-2.5 py-1 font-mono text-xs text-orange-200 hover:bg-orange-500/20"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Mail App
                </a>
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-300">
              {formattedBrief}
            </pre>
          </div>
        )}
      </form>
    </div>
  );
}
