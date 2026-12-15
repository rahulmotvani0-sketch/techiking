import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONTACT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The requested page could not be found on techiking.com. Navigate back to home or explore Techiking engineering services.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto flex max-w-4xl flex-col items-start px-4 py-24 sm:px-6 sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 font-mono text-xs text-orange-300">
          HTTP 404 // ROUTE NOT FOUND
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          This endpoint isn&apos;t provisioned.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
          The page you requested does not exist or moved during our static
          architecture upgrade. Jump back to the main site or inspect our four
          engineering pillars.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/services/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            Explore Services
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 font-mono text-xs text-orange-300 hover:border-slate-600 hover:text-orange-200"
          >
            <Mail className="h-4 w-4" />
            {SITE_CONTACT.email}
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
