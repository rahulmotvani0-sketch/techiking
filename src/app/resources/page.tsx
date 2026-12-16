import type { Metadata } from "next";
import { ResourceBrowser } from "@/components/resource-browser";
import { Accent, CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Resources", description: "Engineering field notes on CI/CD, Kubernetes security, cloud costs, Terraform, VAPT, React performance, and AI-powered operations." };

export default function ResourcesPage() {
  return <><PageHero eyebrow="Resources" title={<>Field <Accent>notes</Accent></>} kicker="Long-form guides written for the engineers who do this work—no gated PDFs, no email walls." /><div className="mx-auto max-w-site px-6 py-20"><ResourceBrowser /></div><CtaBand /></>;
}
