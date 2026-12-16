import { ArrowUpRight, Clock3, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { partner, serviceLinks, site } from "@/lib/site";
import { Brand } from "./brand";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <li><Link href={href} className="text-sm text-body transition-colors hover:text-hi">{children}</Link></li>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer relative mt-6 overflow-hidden bg-[#111713]">
      <div className="hud-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-site px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Brand footer />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-body">Senior DevOps, cloud, and security engineering. Automated, documented systems your team owns outright.</p>
            <ul className="mt-6 space-y-2 font-mono text-[13px] text-dim">
              <li className="flex items-center gap-2"><Mail size={14} className="text-ember" /><a href={`mailto:${site.email}`} className="transition-colors hover:text-hi">{site.email}</a></li>
              <li className="flex items-center gap-2"><Clock3 size={14} className="text-ember" />Replies within one business day</li>
              <li className="flex items-center gap-2"><MapPin size={14} className="text-ember" />{site.location}</li>
            </ul>
          </div>
          <div><p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-dim">Services</p><ul className="space-y-2.5">{serviceLinks.map((link) => <FooterLink key={link.href} href={link.href}>{link.name}</FooterLink>)}</ul></div>
          <div><p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-dim">Company</p><ul className="space-y-2.5"><FooterLink href="/about">About</FooterLink><FooterLink href="/industries">Industries</FooterLink><FooterLink href="/work">Work</FooterLink><FooterLink href="/resources">Resources</FooterLink><FooterLink href="/about#careers">Careers</FooterLink><FooterLink href="/contact">Contact</FooterLink></ul></div>
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-dim">Connect</p>
            <ul className="space-y-2.5">
              <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-hi"><Mail size={16} className="text-ember" />Email our engineers</a></li>
              <li><Link href="/contact" className="inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-hi"><ArrowUpRight size={16} className="text-ember" />Book a strategy call</Link></li>
            </ul>
            <ul className="mt-6 space-y-2.5"><FooterLink href="/privacy">Privacy policy</FooterLink><FooterLink href="/terms">Terms of service</FooterLink></ul>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Engineering partner</p>
            <a href={partner.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-body transition-colors hover:text-hi">{partner.name} <ArrowUpRight size={13} className="text-hud" /></a>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Explore</p>
            <Link href="/services/ai-automation" className="mt-2 inline-flex items-center gap-1.5 text-sm text-body transition-colors hover:text-hi">AI & Automation <ArrowUpRight size={13} className="text-hud" /></Link>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 md:flex-row md:items-center">
          <p className="font-mono text-xs text-dim">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-mono text-xs tracking-[0.2em] text-dim">FROM CODE TO CLOUD <span className="text-ember">{"//"}</span> OPERATIONAL INTELLIGENCE</p>
        </div>
      </div>
    </footer>
  );
}
