"use client";

import { AlertCircle, Check, CheckCircle2, Copy, RotateCw, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/lib/services";

type Status = "idle" | "sending" | "success" | "error" | "captcha";
type Fields = { firstName: string; lastName: string; email: string; phone: string; service: string; message: string; company: string };

function randomDigit() { return Math.floor(Math.random() * 9) + 1; }

export function ContactForm({ initialService = "", initialRole = "" }: { initialService?: string; initialRole?: string }) {
  const searchParams = useSearchParams();
  const resolvedService = initialService || searchParams.get("service") || "";
  const resolvedRole = initialRole || searchParams.get("role") || "";
  const [fields, setFields] = useState<Fields>({ firstName: "", lastName: "", email: "", phone: "", service: resolvedRole ? "Job application" : resolvedService, message: resolvedRole ? `Applying for: ${resolvedRole}\n\n` : "", company: "" });
  const [challenge, setChallenge] = useState({ a: 4, b: 7, answer: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [lastBrief, setLastBrief] = useState("");
  const [copied, setCopied] = useState(false);

  function refreshChallenge() { setChallenge({ a: randomDigit(), b: randomDigit(), answer: "" }); }
  function update(name: keyof Fields, value: string) { setFields((current) => ({ ...current, [name]: value })); if (status !== "idle") setStatus("idle"); }

  async function copyBrief() {
    if (!lastBrief) return;
    try {
      await navigator.clipboard.writeText(lastBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (fields.company.trim().length > 0) return;
    if (!fields.firstName.trim() || !fields.lastName.trim() || !fields.email.trim() || fields.message.trim().length < 10) {
      setError("Please fill in your name, email, and at least 10 characters in the message.");
      setStatus("error");
      return;
    }
    if (Number(challenge.answer) !== challenge.a + challenge.b) { setStatus("captcha"); return; }
    setStatus("sending");
    setError("");
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();
    const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || "a006155a-341c-493a-ae22-c24f0b11216d";
    const brief = `To: hello@techiking.com\nName: ${fields.firstName.trim()} ${fields.lastName.trim()}\nEmail: ${fields.email.trim()}\nPhone: ${fields.phone.trim() || "N/A"}\nService: ${fields.service}\n\n${fields.message.trim()}`;
    setLastBrief(brief);
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...fields, role: resolvedRole }) });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        setReference(`TK-${Date.now().toString(36).toUpperCase()}`);
      } else if (web3formsKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject: `[Techiking Inquiry] ${fields.service || "General"} — ${fields.firstName.trim()} ${fields.lastName.trim()}`,
            from_name: `${fields.firstName.trim()} ${fields.lastName.trim()}`,
            email: fields.email.trim(),
            phone: fields.phone.trim() || "N/A",
            service: fields.service,
            message: fields.message.trim(),
          }),
        });
        const data = await response.json() as { success?: boolean; message?: string };
        if (!response.ok || !data.success) throw new Error(data.message || `Request failed (${response.status})`);
        setReference(`W3F-${Date.now().toString(36).toUpperCase()}`);
      } else {
        const subject = encodeURIComponent(`[Techiking Inquiry] ${fields.service || "General"} — ${fields.firstName.trim()} ${fields.lastName.trim()}`.trim());
        const body = encodeURIComponent(brief);
        window.location.href = `mailto:hello@techiking.com?subject=${subject}&body=${body}`;
        setReference(`MAIL-${Date.now().toString(36).toUpperCase()}`);
      }
      setStatus("success");
      setFields({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "", company: "" });
      refreshChallenge();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sending failed");
      setStatus("error");
    }
  }

  if (status === "success") return (
    <div className="hud-frame border border-line bg-card p-10 text-center" role="status">
      <CheckCircle2 size={36} className="mx-auto text-hud" />
      <h2 className="mt-5 font-display text-xl font-extrabold uppercase text-hi">Message ready</h2>
      {reference && <p className="mt-3 font-mono text-xs tracking-[0.2em] text-ember-soft">REF // {reference}</p>}
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-body">
        {reference.startsWith("MAIL-") ? "Your email draft opened for hello@techiking.com. If your mail app did not open, copy the inquiry brief below." : "Your inquiry was sent. We reply within one business day."}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={copyBrief} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-raised px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-hi hover:border-ember">
          {copied ? <><Check size={14} className="text-hud" /> Copied</> : <><Copy size={14} /> Copy Inquiry Brief</>}
        </button>
        <button type="button" onClick={() => setStatus("idle")} className="font-mono text-xs uppercase tracking-[0.2em] text-ember-soft hover:text-ember">Send another →</button>
      </div>
    </div>
  );

  return (
    <form onSubmit={submit} className="hud-frame space-y-5 border border-line bg-card p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2"><Field label="First name" htmlFor="firstName"><input id="firstName" name="firstName" required maxLength={80} value={fields.firstName} onChange={(event) => update("firstName", event.target.value)} className="field" placeholder="Ada" autoComplete="given-name" /></Field><Field label="Last name" htmlFor="lastName"><input id="lastName" name="lastName" required maxLength={80} value={fields.lastName} onChange={(event) => update("lastName", event.target.value)} className="field" placeholder="Lovelace" autoComplete="family-name" /></Field></div>
      <div className="grid gap-5 sm:grid-cols-2"><Field label="Work email" htmlFor="email"><input id="email" name="email" type="email" required maxLength={254} value={fields.email} onChange={(event) => update("email", event.target.value)} className="field" placeholder="you@company.com" autoComplete="email" /></Field><Field label="Phone (optional)" htmlFor="phone"><input id="phone" name="phone" type="tel" maxLength={40} value={fields.phone} onChange={(event) => update("phone", event.target.value)} className="field" placeholder="+1 555 000 0000" autoComplete="tel" /></Field></div>
      <Field label="What do you need?" htmlFor="service"><select id="service" name="service" required value={fields.service} onChange={(event) => update("service", event.target.value)} className="field"><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug} value={service.name}>{service.name}</option>)}<option value="Job application">Job application</option><option value="Something else">Something else</option></select></Field>
      <Field label="Message" htmlFor="message"><textarea id="message" name="message" required minLength={10} maxLength={5000} rows={5} value={fields.message} onChange={(event) => update("message", event.target.value)} className="field" placeholder="Tell us about your infrastructure, team size, and what's slowing you down." /></Field>
      <div className="hidden" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={(event) => update("company", event.target.value)} /></label></div>
      <div className="flex flex-wrap items-end gap-4"><Field label={`Human check: ${challenge.a} + ${challenge.b} =`} htmlFor="captcha"><div className="flex items-center gap-2"><input id="captcha" name="captcha" inputMode="numeric" required value={challenge.answer} onChange={(event) => { setChallenge((current) => ({ ...current, answer: event.target.value })); setStatus("idle"); }} className="field w-24" placeholder="?" /><button type="button" onClick={refreshChallenge} aria-label="New human-check question" className="p-2 text-dim hover:text-hi"><RotateCw size={15} /></button></div></Field><div className="ml-auto"><button type="submit" disabled={status === "sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(54,89,227,0.2)] transition-all hover:bg-ember-deep disabled:cursor-wait disabled:opacity-60">{status === "sending" ? "Transmitting…" : "Send message"}<Send size={15} /></button></div></div>
      {(status === "error" || status === "captcha") && <p role="alert" className="flex items-start gap-2 border border-ember/40 bg-ember/10 p-3 text-sm text-hi"><AlertCircle size={16} className="mt-0.5 shrink-0 text-ember" />{status === "captcha" ? "Math check failed—try again." : <span>{error} You can also email <a href="mailto:hello@techiking.com" className="text-ember-soft underline">hello@techiking.com</a>.</span>}</p>}
      <p className="font-mono text-[10px] leading-relaxed tracking-[0.08em] text-dim">By submitting, you agree to our privacy policy. We use these details only to respond to your inquiry.</p>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return <label htmlFor={htmlFor} className="block"><span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{label}</span>{children}</label>;
}
