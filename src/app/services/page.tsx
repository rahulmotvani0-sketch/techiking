import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Clock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ENGAGEMENT_MODELS,
  PILLAR_DETAILS,
  SERVICE_PILLARS,
  SITE_CONTACT,
  TECH_STACK,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Services & Engagement Models",
  description:
    "Explore Techiking engineering services across DevOps, Cloud & SRE, VAPT & DevSecOps, AI & Automation Systems, and Full-Stack Product Engineering.",
  alternates: {
    canonical: "/services/",
  },
};

const PILLAR_ICONS = [Cloud, ShieldCheck, Bot, Code2];

export default function ServicesPage() {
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
              {"// SERVICES & ENGAGEMENT MODELS"}
            </p>
            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Four Engineering Pillars. Built Inside Your Repositories.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Techiking connects you directly to the senior delivery bench of{" "}
              <a
                href={SITE_CONTACT.parentUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white underline decoration-orange-500/60 underline-offset-4 hover:text-orange-300"
              >
                ALTechnovations
              </a>{" "}
              and{" "}
              <a
                href={SITE_CONTACT.aiStudioUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white underline decoration-orange-500/60 underline-offset-4 hover:text-orange-300"
              >
                AITechnovations
              </a>
              . Zero lock-in, 100% client-owned code and Terraform.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110"
              >
                Scope Your Engagement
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

        {/* Pillar Deep-Dives */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              {"// CAPABILITY BREAKDOWN"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Deliverables, Bottlenecks Solved &amp; Typical Timelines
            </h2>
          </div>

          <div className="mt-10 space-y-8">
            {SERVICE_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Code2;
              const detail = PILLAR_DETAILS.find((d) => d.id === pillar.id);

              return (
                <article
                  key={pillar.id}
                  id={pillar.id}
                  className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-6">
                    <div className="max-w-2xl">
                      <span className="font-mono text-xs text-orange-400">
                        {pillar.tag}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {pillar.summary}
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-orange-400">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {detail && (
                    <div className="mt-6 grid gap-8 md:grid-cols-2">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                          Bottlenecks We Eliminate
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {detail.targetBottlenecks.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-300"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                          Concrete Engineering Deliverables
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {detail.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-200"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {pillar.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    {detail && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                        <Clock className="h-3.5 w-3.5" />
                        {detail.timeline}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Engagement Models */}
        <section className="border-y border-slate-800/80 bg-[#080d1a] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                {"// HOW TO ENGAGE"}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Four Engagement Models Built for Predictable Delivery
              </h2>
              <p className="mt-3 text-slate-300">
                Start with a focused 2–3 week workflow pilot or commit directly
                to a 90-day modernization or embedded senior pod.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ENGAGEMENT_MODELS.map((model) => (
                <article
                  key={model.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-orange-400">
                        {model.tag}
                      </span>
                      <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                        {model.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-white">
                      {model.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-400">
                      Best for: {model.bestFor}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {model.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {model.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-orange-300 hover:text-orange-200"
                    >
                      Request this model
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Core Stack + CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1020] p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              {"// PRODUCTION STACK"}
            </p>
            <h2 className="mt-2 text-xl font-bold text-white">
              Battle-tested tooling across cloud, security, AI, and product
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-6">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
              >
                Book a 15-Min Discovery Call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/security/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                View Security &amp; VAPT Practices
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
