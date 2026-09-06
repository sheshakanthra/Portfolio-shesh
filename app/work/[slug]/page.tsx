import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ArchFlow } from "@/components/ArchFlow";
import { MetricMeters } from "@/components/MetricMeter";
import { projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

const sections = [
  { key: "problem", label: "Problem", lead: "What exists and why it hurts" },
  { key: "approach", label: "System", lead: "How the solution works" },
  { key: "result", label: "Outcome", lead: "What actually happened" },
] as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();
  const project = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto w-full max-w-[980px] px-6 pb-[clamp(80px,12vh,140px)] pt-28 md:px-10">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 font-mono text-[13px] text-text-dim transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> all work
      </Link>

      {/* Header */}
      <header className="mt-10">
        <p className="section-label">
          Project {project.index} — {project.signal}
        </p>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h1 className="font-display text-[clamp(40px,7vw,72px)] font-bold uppercase leading-[0.95] text-text">
            {project.title}
          </h1>
          <span className="tnum font-mono text-[14px] text-text-dim">{project.year}</span>
        </div>
        <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-text">
          {project.summary}
        </p>
      </header>

      {/* Meta strip */}
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border py-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-5 font-mono text-[13px]">
          <Link
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-text-dim transition-colors hover:text-accent"
          >
            <Github size={15} /> repository
          </Link>
          {project.live && (
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-dim transition-colors hover:text-accent"
            >
              <ExternalLink size={15} /> live
            </Link>
          )}
        </div>
      </div>

      {/* System flow */}
      <section className="mt-12">
        <h2 className="section-label">System flow</h2>
        <div className="mt-4">
          <ArchFlow steps={project.architecture} />
        </div>
      </section>

      {/* Narrative sections */}
      <div className="mt-12 space-y-12">
        {sections.map((s, i) => (
          <section key={s.key} className="grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr] md:gap-10">
            <div>
              <p className="tnum font-mono text-[11px] text-text-subtle">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-1 font-mono text-[12px] uppercase tracking-wider text-accent-dim">
                {s.label}
              </h2>
              <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-text-subtle">
                {s.lead}
              </p>
            </div>
            <p className="max-w-[64ch] text-[16px] leading-relaxed text-text">
              {project[s.key]}
            </p>
          </section>
        ))}
      </div>

      {/* Evaluation */}
      {project.metrics && (
        <section className="crosshair mt-14 rounded-[8px] border border-border p-6 md:p-8">
          <h2 className="section-label">Evaluation — runs in CI on every commit</h2>
          <div className="mt-6 max-w-[620px]">
            <MetricMeters metrics={project.metrics} />
          </div>
        </section>
      )}

      {/* Next project */}
      <nav className="mt-16 border-t border-border pt-8" aria-label="Next project">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Link
            href="/contact"
            className="link-sweep font-mono text-[13px] text-text-dim transition-colors hover:text-accent"
          >
            Want something like this built? Get in touch →
          </Link>
          <Link href={`/work/${next.slug}`} className="group text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-subtle">
              Next project
            </p>
            <p className="font-display mt-1 inline-flex items-center gap-2 text-[26px] font-bold uppercase leading-none text-text-dim transition-colors duration-300 group-hover:text-text">
              {next.title}
              <ArrowRight
                size={18}
                className="text-text-subtle transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
              />
            </p>
          </Link>
        </div>
      </nav>
    </article>
  );
}
