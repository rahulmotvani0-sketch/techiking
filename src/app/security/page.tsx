import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SECURITY_CONTROLS, SITE_CONTACT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Security, DevSecOps & VAPT",
  description:
    "How Techiking implements CI/CD DevSecOps gates, OWASP-aligned VAPT, ISO 27001 readiness, AI human-in-the-loop guardrails, and 100% client repository ownership.",
  alternates: {
    canonical: "/security/",
  },
};

const CONTROL_ICONS = [ShieldCheck, Lock, KeyRound, CheckCircle2];

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-orange-600/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              {"// DEVSECOPS, VAPT & GOVERNANCE"}
            </p>
            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Security Gated Into Every Commit. 100% Client-Owned Infrastructure.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Led by founder &amp; interim CISO (ISO 27001) Arpit Christie,
              Techiking embeds shift-left SAST/DAST/SCA gates, OWASP VAPT, and
              zero-trust secrets handling directly into your delivery lifecycle.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110"
              >
                Request Security / VAPT Scope
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 font-mono text-sm text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Mail className="h-4 w-4 text-orange-400" />
                {SITE_CONTACT.email}
              </a>
            </div>
          </div>
        </section>

        {/* Controls Grid */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              {"// FOUR SECURITY LAYERS"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              From Pull Request Gates to ISO 27001 Readiness
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SECURITY_CONTROLS.map((item, idx) => {
              const Icon = CONTROL_ICONS[idx] ?? ShieldCheck;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-orange-400">
                        {item.tag}
                      </span>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-orange-400">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {item.controls.map((control) => (
                        <li
                          key={control}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{control}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* AI Guardrails & Client Ownership */}
        <section className="border-y border-slate-800/80 bg-[#080d1a] py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1020] p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                {"// AI & AIOPS GUARDRAILS"}
              </p>
              <h2 className="mt-2 text-xl font-bold text-white">
                Human-in-the-Loop Automation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Production AI and AIOps pipelines operate behind explicit policy
                engines and audit logs:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Structured request → policy → execution → status →
                    reconciliation lifecycle
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Human approval gates before high-impact remediation actions
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Complete prompt, decision, and model-version audit trails
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-500/40 bg-orange-500/5 p-7">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                {"// ZERO VENDOR LOCK-IN"}
              </p>
              <h2 className="mt-2 text-xl font-bold text-white">
                100% Client Repository &amp; IaC Ownership Guarantee
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Every engagement is delivered inside your own Git repositories,
                CI/CD runners, and cloud accounts:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    100% client ownership of application code, Terraform/Ansible
                    IaC, and container images
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Least-privilege access scoped to your approved IAM policies
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Complete operational runbooks and architecture handoff
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
