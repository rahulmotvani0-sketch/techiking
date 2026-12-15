import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONTACT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "B2B Outreach & Privacy Notice",
  description:
    "Privacy and B2B outreach transparency notice for techiking.com and hello@techiking.com, including zero ad-tracker cookies and direct opt-out instructions.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-orange-300 hover:text-orange-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to techiking.com
        </Link>

        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-orange-400">
          {"// B2B OUTREACH & PRIVACY NOTICE"}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Privacy, Cookies &amp; Direct B2B Outreach Transparency
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          Techiking (<span className="font-mono text-white">techiking.com</span>)
          is the sister and outbound engineering brand of{" "}
          <a
            href={SITE_CONTACT.parentUrl}
            target="_blank"
            rel="noreferrer"
            className="text-white underline decoration-orange-500/60 underline-offset-4 hover:text-orange-300"
          >
            ALTechnovations
          </a>
          . This page explains how we handle website visits and business-to-business
          email communications from{" "}
          <span className="font-mono text-white">{SITE_CONTACT.email}</span>.
        </p>

        <div className="mt-10 space-y-6">
          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              1. Zero Advertising Trackers or Behavioral Cookies
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              <span className="font-mono text-white">techiking.com</span> is a
              static engineering website. We do not place third-party
              advertising pixels, cross-site retargeting scripts, or ad-tracker
              cookies on your browser.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="text-lg font-bold text-white">
              2. Direct B2B Outreach from {SITE_CONTACT.email}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              We send targeted business-to-business emails from{" "}
              <span className="font-mono text-white">{SITE_CONTACT.email}</span>{" "}
              to engineering leaders, founders, and security stakeholders where
              our DevOps, Cloud FinOps, VAPT, AI, or Full-Stack capabilities are
              directly relevant. We use only publicly available business contact
              details or direct referrals.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="text-lg font-bold text-white">
              3. Inquiry Form Information
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              When you submit the inquiry form on{" "}
              <Link href="/#contact" className="text-orange-300 hover:underline">
                techiking.com/#contact
              </Link>
              , your name, work email, selected focus area, and project details
              are formatted locally in your browser to compose an email to{" "}
              <span className="font-mono text-white">{SITE_CONTACT.email}</span>{" "}
              or copy directly to your clipboard. We use details you share
              solely to evaluate and respond to your engineering inquiry.
            </p>
          </section>

          <section className="rounded-2xl border border-orange-500/40 bg-orange-500/5 p-6">
            <h2 className="text-lg font-bold text-white">
              4. Instant Opt-Out &amp; Data Removal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Prefer not to receive outreach from Techiking or ALTechnovations?
              Reply &ldquo;unsubscribe&rdquo; or &ldquo;opt out&rdquo; to any
              message, or email{" "}
              <a
                href={`mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
                  "Opt-Out Request"
                )}`}
                className="font-mono text-orange-300 underline underline-offset-4 hover:text-orange-200"
              >
                {SITE_CONTACT.email}
              </a>{" "}
              and we will remove your address from our outreach list promptly.
            </p>
            <div className="mt-5">
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-2 font-mono text-xs text-orange-200 hover:bg-orange-500/20"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact {SITE_CONTACT.email}
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
