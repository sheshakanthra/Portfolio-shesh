"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ArchFlow } from "@/components/ArchFlow";
import { MetricMeters } from "@/components/MetricMeter";
import type { Project } from "@/data/content";
import { EASE, DUR } from "@/lib/motion";

const columns = [
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "result", label: "Result" },
] as const;

function DossierRow({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const panelId = `dossier-${project.slug}`;

  return (
    <article className="border-b border-border">
      {/* Index row — the whole row is the toggle */}
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-4 py-6 text-left transition-colors duration-300 md:grid-cols-[56px_1fr_auto_auto] md:gap-x-6"
        >
          <span
            className={`tnum font-mono text-[13px] transition-colors duration-300 ${
              open ? "text-accent" : "text-text-subtle group-hover:text-accent"
            }`}
          >
            {project.index}
          </span>

          <span className="min-w-0">
            <span
              className={`font-display block truncate text-[clamp(26px,4vw,40px)] font-bold uppercase leading-none transition-all duration-300 ${
                open ? "text-text" : "text-text-dim group-hover:translate-x-1 group-hover:text-text"
              }`}
            >
              {project.title}
            </span>
            <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-wider text-text-dim">
              {project.signal}
            </span>
          </span>

          <span className="tnum hidden font-mono text-[12px] text-text-dim md:block">
            {project.year}
          </span>

          <span
            className={`self-center text-text-dim transition-transform duration-300 ${
              open ? "rotate-45 text-accent" : "group-hover:text-text"
            }`}
            aria-hidden
          >
            <Plus size={18} />
          </span>
        </button>
      </h3>

      {/* Expanded dossier */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: DUR.base + 0.1, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-10 md:pl-[80px]">
              <p className="max-w-[62ch] text-[16px] leading-relaxed text-text">
                {project.summary}
              </p>

              {/* Problem / Approach / Result */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {columns.map((c) => (
                  <div key={c.key}>
                    <p className="section-label mb-2" style={{ fontSize: "10px" }}>
                      {c.label}
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-text-dim">
                      {project[c.key]}
                    </p>
                  </div>
                ))}
              </div>

              {/* System flow */}
              <div className="mt-8">
                <p className="section-label mb-3" style={{ fontSize: "10px" }}>
                  System flow
                </p>
                <ArchFlow steps={project.architecture} />
              </div>

              {/* Evaluation */}
              {project.metrics && (
                <div className="crosshair mt-8 max-w-[560px] rounded-[8px] border border-border p-5">
                  <p className="section-label mb-4" style={{ fontSize: "10px" }}>
                    Evaluation — runs in CI on every commit
                  </p>
                  <MetricMeters metrics={project.metrics} />
                </div>
              )}

              {/* Footer */}
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-4 font-mono text-[12px]">
                  <Link
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-dim transition-colors duration-150 hover:text-accent"
                  >
                    <Github size={13} /> repo
                  </Link>
                  {project.live && (
                    <Link
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-text-dim transition-colors duration-150 hover:text-accent"
                    >
                      <ExternalLink size={13} /> live
                    </Link>
                  )}
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 text-text transition-colors duration-150 hover:text-accent"
                  >
                    full case study <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

/**
 * The project index — every project is a numbered dossier that expands
 * in place. One dossier open at a time; the first opens by default so
 * the strongest work is visible without interaction.
 */
export function ProjectDossier({
  projects,
  defaultOpen,
}: {
  projects: Project[];
  defaultOpen?: string;
}) {
  const [openSlug, setOpenSlug] = React.useState<string | null>(
    defaultOpen ?? projects[0]?.slug ?? null
  );

  return (
    <div className="border-t border-border">
      {projects.map((p) => (
        <DossierRow
          key={p.slug}
          project={p}
          open={openSlug === p.slug}
          onToggle={() => setOpenSlug((cur) => (cur === p.slug ? null : p.slug))}
        />
      ))}
    </div>
  );
}
