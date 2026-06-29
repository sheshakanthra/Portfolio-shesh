import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
  { key: "problem", label: "PROBLEM" },
  { key: "approach", label: "APPROACH" },
  { key: "result", label: "RESULT" },
] as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-[820px] px-6 pb-[clamp(80px,12vh,140px)] pt-28 md:px-10">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 font-mono text-[13px] text-text-dim transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> ~/work
      </Link>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="tracking-display font-sans text-[40px] font-bold leading-tight text-text">
          <span className="mr-3 font-mono text-[18px] text-accent align-middle">
            [{project.index}]
          </span>
          {project.title}
        </h1>
        <span className="font-mono text-[14px] text-text-dim">
          {project.year}
        </span>
      </div>

      <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-text">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-5 font-mono text-[13px]">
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

      <div className="mt-12 space-y-10 border-t border-border pt-10">
        {sections.map((s) => (
          <section key={s.key}>
            <h2 className="font-mono text-[12px] tracking-wider text-accent-dim">
              {s.label}
            </h2>
            <p className="mt-3 max-w-[64ch] text-[16px] leading-relaxed text-text">
              {project[s.key]}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-14 border-t border-border pt-8">
        <Link
          href="/contact"
          className="font-mono text-[14px] text-text-dim transition-colors hover:text-accent"
        >
          Want something like this built? ~/contact →
        </Link>
      </div>
    </article>
  );
}
