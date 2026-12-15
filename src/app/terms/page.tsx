import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONTACT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Terms of Service | Techiking",
  description:
    "Terms of Service for techiking.com, the sister and outbound engineering brand of ALTechnovations.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
          {"// LEGAL"}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-xs text-slate-400">
          Last updated: December 15, 2026
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300">
          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="text-lg font-bold text-white">1. Scope &amp; Entity</h2>
            <p className="mt-2">
              Techiking (<span className="font-mono text-white">techiking.com</span>)
              operates as the sister and outbound engineering brand of{" "}
              <a
                href={SITE_CONTACT.parentUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white underline decoration-orange-400/60 underline-offset-4 hover:text-orange-300"
              >
                ALTechnovations
              </a>
              . Website content is informational and does not constitute a
              binding statement of work until executed in writing.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="text-lg font-bold text-white">
              2. Client Ownership &amp; Deliverables
            </h2>
            <p className="mt-2">
              Unless explicitly agreed otherwise in a signed Master Services
              Agreement (MSA) or Statement of Work (SOW), clients retain 100%
              ownership of custom source code, Terraform/Ansible Infrastructure
              as Code, and cloud accounts provisioned for their engagement.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="text-lg font-bold text-white">
              3. Acceptable Use &amp; Security Testing
            </h2>
            <p className="mt-2">
              Any VAPT or security assessment is performed strictly within
              written, authorized scope and target boundaries approved by the
              client.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6">
            <h2 className="text-lg font-bold text-white">4. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms or data handling (see our{" "}
              <Link
                href="/privacy/"
                className="text-white underline decoration-orange-400/60 underline-offset-4 hover:text-orange-300"
              >
                Privacy Policy
              </Link>
              ) can be directed to{" "}
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="font-mono text-orange-300 hover:text-orange-200"
              >
                {SITE_CONTACT.email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
