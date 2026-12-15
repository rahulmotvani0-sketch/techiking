"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Mail, ArrowUpRight } from "lucide-react";
import { SITE_CONTACT } from "@/data/siteContent";

const NAV_LINKS = [
  { label: "Services", href: "/services/" },
  { label: "Industries", href: "/industries/" },
  { label: "Work", href: "/work/" },
  { label: "Security", href: "/security/" },
  { label: "About", href: "/about/" },
  { label: "Resources", href: "/resources/" },
  { label: "Contact", href: "/contact/" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600 font-mono text-sm font-bold text-white shadow-lg shadow-orange-500/20">
            TK
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white">
              Techiking
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              by ALTechnovations
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-orange-400" />
            {SITE_CONTACT.email}
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:brightness-110"
          >
            Book Discovery
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-[#080d1a] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-sm font-semibold text-orange-200"
            >
              Book Discovery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Mail className="h-4 w-4" />
              {SITE_CONTACT.email}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
