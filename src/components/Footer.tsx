import Link from "next/link";
import { SITE_CONTACT } from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#050811] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-xs text-slate-400 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-semibold text-white">Techiking</span> — Sister
            &amp; Outbound Brand of{" "}
            <a
              href={SITE_CONTACT.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="text-white underline decoration-orange-400/60 underline-offset-4 hover:text-orange-400"
            >
              ALTechnovations
            </a>
            .
          </div>

          <nav
            aria-label="Site links"
            className="flex flex-wrap items-center gap-4 text-slate-300"
          >
            <Link href="/services/" className="hover:text-white">
              Services
            </Link>
            <Link href="/industries/" className="hover:text-white">
              Industries
            </Link>
            <Link href="/work/" className="hover:text-white">
              Work
            </Link>
            <Link href="/security/" className="hover:text-white">
              Security
            </Link>
            <Link href="/about/" className="hover:text-white">
              About
            </Link>
            <Link href="/resources/" className="hover:text-white">
              Resources
            </Link>
            <Link href="/contact/" className="hover:text-white">
              Contact
            </Link>
            <Link href="/privacy/" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-white">
              Terms
            </Link>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="text-orange-300 hover:text-orange-200"
            >
              {SITE_CONTACT.email}
            </a>
            <a
              href={SITE_CONTACT.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              altechnovations.com
            </a>
            <a
              href={SITE_CONTACT.aiStudioUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              aitechnovations.com
            </a>
            <a
              href={SITE_CONTACT.saasUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              clyqforge.ai
            </a>
            <a
              href={SITE_CONTACT.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              rahul.techiking.com
            </a>
          </div>
          <p className="text-slate-500">
            100% client-owned repositories, IaC &amp; cloud accounts.
          </p>
        </div>
      </div>
    </footer>
  );
}
