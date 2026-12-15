import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CASE_STUDIES, FEATURED_WORK, SITE_CONTACT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Work & Case Studies | Techiking — Built. Shipped. Running.",
  description:
    "Client and engineering case studies across Techiking and ALTechnovations: DataCraft Solutions (130+ websites), Skyline Career, Zenthoris, Jashom Technologies, and Indira Foundation.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              {"// FEATURED WORK"}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Built. Shipped. Running.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Selected client deliveries from the ALTechnovations &amp; Techiking
              group alongside production infrastructure and AI platforms.
            </p>
          </div>
          <a
            href={SITE_CONTACT.portfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 font-mono text-xs text-orange-300 transition hover:border-slate-500 hover:text-orange-200"
          >
            Deep technical case studies
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Client Case Studies */}
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Client Engagements
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {FEATURED_WORK.map((item) => (
              <article
                key={item.client}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-orange-500/10 px-2.5 py-1 font-mono text-xs text-orange-300">
                      {item.client} · {item.sector}
                    </span>
                    <span className="font-mono text-xs text-emerald-400">
                      {item.outcome}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Engineering & AI Platforms */}
        <section className="mt-16">
          <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Platform, Security &amp; AI Case Studies
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#080d1a] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-xs text-orange-300">
                      {study.category}
                    </span>
                    <span className="font-mono text-xs text-emerald-400">
                      {study.impact}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {study.details}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
          <div>
            <h2 className="text-lg font-bold text-white">
              Want similar results for your stack?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Start with a 15-minute technical discovery call.
            </p>
          </div>
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Start a Conversation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
