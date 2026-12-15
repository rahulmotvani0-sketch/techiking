"use client";

import { useState, FormEvent } from "react";
import { Mail, Copy, Check, Send } from "lucide-react";
import { SITE_CONTACT } from "@/data/siteContent";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("DevOps, Cloud & SRE");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Techiking Inquiry] ${service} — ${name || "New Project"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nWork Email: ${email}\nFocus Area: ${service}\n\nDetails:\n${message}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
            Direct Cold-Email & Inquiry Desk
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
              {copied ? (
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
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
          >
            Primary Focus
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="DevOps, Cloud & SRE">DevOps, Cloud & SRE</option>
            <option value="VAPT, DevSecOps & Compliance">
              VAPT, DevSecOps & Compliance
            </option>
            <option value="AI & Automation Systems">
              AI & Automation Systems
            </option>
            <option value="Web, Mobile & Product Engineering">
              Web, Mobile & Product Engineering
            </option>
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
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your stack, timeline, or audit target..."
            className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            Send to {SITE_CONTACT.email}
          </button>

          {submitted && (
            <p className="text-xs text-emerald-400">
              Email draft opened for {SITE_CONTACT.email}.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
