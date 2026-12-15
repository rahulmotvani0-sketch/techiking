import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ENGINEERING_FUNCTIONS,
  GROUP_ENTITIES,
  LEADERSHIP_PROFILE,
  PROCESS_STEPS,
  SITE_CONTACT,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About Techiking & ALTechnovations Group",
  description:
    "Meet the ALTechnovations × Techiking × AITechnovations × ClyqForge.ai engineering group, founder Arpit Christie, and our senior engineering functions.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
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
              {"// GROUP ARCHITECTURE & LEADERSHIP"}
            </p>
            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              ALTechnovations × Techiking × AITechnovations
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Techiking is the dedicated sister and outbound engineering brand of{" "}
              <a
                href={SITE_CONTACT.parentUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white underline decoration-orange-500/60 underline-offset-4 hover:text-orange-300"
              >
                ALTechnovations
              </a>{" "}
              (&ldquo;Where Logic Meets Agility&rdquo;), connecting founders and
              engineering leaders directly to our senior DevOps, security, AI,
              and product teams.
            </p>
          </div>
        </section>

        {/* Founder Leadership Profile */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-3xl">
                <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                  {"// ENGINEERING LEADERSHIP"}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {LEADERSHIP_PROFILE.name}
                </h2>
                <p className="mt-1 font-mono text-sm text-emerald-400">
                  {LEADERSHIP_PROFILE.role}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-400">
                  {LEADERSHIP_PROFILE.experience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {LEADERSHIP_PROFILE.bio}
                </p>
              </div>

              <div className="w-full max-w-sm rounded-xl border border-slate-800 bg-slate-900/60 p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Leadership Roles
                </p>
                <ul className="mt-3 space-y-2.5">
                  {LEADERSHIP_PROFILE.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Functions */}
        <section className="border-y border-slate-800/80 bg-[#080d1a] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                {"// SENIOR BENCH"}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Core Engineering Functions
              </h2>
              <p className="mt-3 text-slate-300">
                Cross-functional senior specialists collaborating across cloud
                foundations, AI systems, product code, and QA governance.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ENGINEERING_FUNCTIONS.map((fn) => (
                <article
                  key={fn.id}
                  className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">{fn.title}</h3>
                    <Users className="h-4 w-4 text-orange-400" />
                  </div>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {fn.focus}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {fn.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Group Relationship */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              {"// GROUP ECOSYSTEM"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How Our Four Brands Fit Together
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GROUP_ENTITIES.map((entity) => (
              <a
                key={entity.name}
                href={entity.url}
                target={entity.highlight ? undefined : "_blank"}
                rel={entity.highlight ? undefined : "noreferrer"}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition ${
                  entity.highlight
                    ? "border-orange-500/60 bg-orange-500/10"
                    : "border-slate-800 bg-[#0b1020] hover:border-slate-700"
                }`}
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {entity.role}
                  </p>
                  <h3 className="mt-2 flex items-center justify-between text-lg font-bold text-white">
                    {entity.name}
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-orange-400" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {entity.description}
                  </p>
                </div>
                <span className="mt-4 font-mono text-xs text-orange-300">
                  {entity.domain}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 4-Phase Delivery Process */}
        <section className="border-t border-slate-800/80 bg-[#080d1a] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                  {"// DELIVERY PROCESS"}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Discover → Architect → Build &amp; Automate → Run &amp; Scale
                </h2>
              </div>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
              >
                Start Discovery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
                >
                  <span className="font-mono text-2xl font-bold text-orange-400">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span>Direct outbound &amp; delivery desk:</span>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-orange-300 hover:text-orange-200"
              >
                <Mail className="h-3.5 w-3.5" />
                {SITE_CONTACT.email}
              </a>
              <span>·</span>
              <span>Parent group desk:</span>
              <a
                href={`mailto:${SITE_CONTACT.groupEmail}`}
                className="font-mono text-slate-200 hover:text-white"
              >
                {SITE_CONTACT.groupEmail}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
