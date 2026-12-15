import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { INDUSTRIES, SITE_CONTACT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Industries | Techiking — DevOps, Cloud, Security & AI",
  description:
    "How Techiking and ALTechnovations serve VC-Backed SaaS, FinTech & Banking, E-Commerce & Retail, and Healthcare & Regulated Industries.",
};

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
            {"// INDUSTRIES WE SERVE"}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Production engineering tailored to regulated and high-growth teams.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Backed by{" "}
            <a
              href={SITE_CONTACT.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="text-white underline decoration-orange-500/60 underline-offset-4 hover:text-orange-300"
            >
              ALTechnovations
            </a>
            , we adapt cloud, DevSecOps, VAPT, and AI delivery to the compliance
            and uptime realities of your sector.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
            >
              <div>
                <span className="font-mono text-xs text-orange-400">
                  {industry.tag}
                </span>
                <h2 className="mt-3 text-xl font-bold text-white">
                  {industry.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {industry.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {industry.priorities.map((item) => (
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

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {industry.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 rounded-2xl border border-slate-800 bg-[#080d1a] p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">
                Planning an audit, migration, or AI rollout?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Book a 15-minute discovery call or email{" "}
                <span className="font-mono text-white">
                  {SITE_CONTACT.email}
                </span>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Book Discovery
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 font-mono text-xs text-slate-200 hover:border-slate-500 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-orange-400" />
                {SITE_CONTACT.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
