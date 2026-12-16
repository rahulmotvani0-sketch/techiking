import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero } from "@/components/ui";
import { articles, getArticle } from "@/lib/content";

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt, openGraph: { type: "article", title: article.title, description: article.excerpt, publishedTime: article.date }, alternates: { canonical: `/resources/${article.slug}` } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const index = articles.findIndex((item) => item.slug === slug);
  const previous = articles[index - 1];
  const next = articles[index + 1];
  const jsonLd = { "@context": "https://schema.org", "@type": "TechArticle", headline: article.title, description: article.excerpt, datePublished: article.date, author: { "@type": "Organization", name: "TECHIKING" }, publisher: { "@type": "Organization", name: "TECHIKING" }, mainEntityOfPage: `https://techiking.com/resources/${article.slug}` };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><PageHero titleSize="lg" breadcrumb={<Link href="/resources" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-dim hover:text-hi"><ArrowLeft size={13} />All field notes</Link>} eyebrow={<>{article.category} <span className="text-dim">/</span> {new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.date))}</>} title={article.title} kicker={article.excerpt}><div className="mt-7 flex flex-wrap items-center gap-4 font-mono text-xs text-dim"><span className="flex items-center gap-1.5"><Clock3 size={13} />{article.readTime}</span><span>By TECHIKING Engineering</span></div></PageHero><article className="mx-auto max-w-site px-6 py-20"><div className="grid gap-12 lg:grid-cols-[220px_minmax(0,720px)] lg:justify-center"><aside className="lg:sticky lg:top-24 lg:h-fit"><p className="font-mono text-[10px] uppercase tracking-[0.25em] text-dim">In this note</p><ol className="mt-4 space-y-3">{article.sections.map((section, sectionIndex) => <li key={section.heading}><a href={`#section-${sectionIndex + 1}`} className="text-sm leading-relaxed text-body transition-colors hover:text-ember">{String(sectionIndex + 1).padStart(2, "0")} · {section.heading}</a></li>)}</ol><div className="mt-7 flex flex-wrap gap-2">{article.tags.map((tag) => <span key={tag} className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase text-dim">{tag}</span>)}</div></aside><div className="prose-ikg min-w-0 space-y-12">{article.sections.map((section, sectionIndex) => <Reveal key={section.heading}><section id={`section-${sectionIndex + 1}`} className="scroll-mt-24 border-b border-line pb-12 pt-2 first:pt-0 [&+div]:mt-12"><p className="font-mono text-[11px] tracking-[0.25em] text-ember">SECTION.{String(sectionIndex + 1).padStart(2, "0")}</p><h2 className="mt-3 font-display text-2xl font-extrabold uppercase leading-tight text-hi md:text-3xl">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section></Reveal>)}<div className="mt-10 border border-line bg-card p-6"><p className="font-mono text-[10px] uppercase tracking-[0.25em] text-hud">Need help implementing this?</p><p className="mt-3 text-sm leading-relaxed text-body">Bring us the current architecture and constraints. We’ll help turn the practices in this guide into a practical delivery plan.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-soft hover:text-ember">Talk to an engineer <ArrowRight size={13} /></Link></div></div></div><nav className="mx-auto mt-16 grid max-w-4xl gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="More articles">{previous ? <Link href={`/resources/${previous.slug}`} className="group border border-line p-5 hover:border-ember/40"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">← Previous</span><p className="mt-2 font-display text-sm font-bold uppercase text-hi group-hover:text-ember">{previous.title}</p></Link> : <span />}{next && <Link href={`/resources/${next.slug}`} className="group border border-line p-5 text-right hover:border-ember/40"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Next →</span><p className="mt-2 font-display text-sm font-bold uppercase text-hi group-hover:text-ember">{next.title}</p></Link>}</nav></article><CtaBand /></>;
}
