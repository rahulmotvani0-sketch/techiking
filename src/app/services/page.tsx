import type { Metadata } from "next";
import { ServiceCatalog } from "@/components/service-catalog";
import { Accent, CtaBand, PageHero } from "@/components/ui";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "DevOps implementation, DevSecOps, cloud migrations, cost optimization, VAPT, web development, and AI automation with clear scope and full handover.",
};

export default function ServicesPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.name, url: `https://techiking.com/services/${service.slug}` })) };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><PageHero eyebrow="Services" title={<>Pick a target. <Accent>We&apos;ll take it down</Accent>.</>} kicker="Seven engagement types, one operating model: senior engineers, clear timelines, and a handover package your team owns outright." /><div className="mx-auto max-w-site px-6 pb-24 pt-16 md:pb-32"><ServiceCatalog /></div><CtaBand /></>;
}
