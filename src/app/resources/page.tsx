import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RESOURCES_GUIDES, SITE_CONTACT, WHY_US_PILLARS } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Resources & Playbooks | Techiking",
  description:
    "Engineering playbooks, OWASP VAPT checklists, FinOps cost-reduction guides, and AIOps architecture patterns from Techiking & ALTechnovations.",
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
            {"// ENGINEERING RESOURCES"}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Playbooks, checklists &amp; delivery standards.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            How we execute 90-day DevOps transformations, OWASP security
            audits, cloud FinOps reviews, and human-in-the-loop AI systems.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {RESOURCES_GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-orange-400">
                  {guide.tag}
                </span>
                <FileText className="h-4 w-4 text-slate-400" />
              </div>
              <h2 className="mt-3 text-xl font-bold text-white">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {guide.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4">
                {guide.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Why Us Strip */}
        <section className="mt-16 rounded-2xl border border-slate-800 bg-[#080d1a] p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
            {"// NO JUNIORS. NO LOCK-IN. NO SURPRISES."}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Our operating principles
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-800 bg-[#0b1020] p-4"
              >
                <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
            <p className="text-sm text-slate-300">
              Want a tailored baseline review for your repository or AWS/Azure
              account? Email{" "}
              <span className="font-mono text-white">{SITE_CONTACT.email}</span>
              .
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Request Review
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
