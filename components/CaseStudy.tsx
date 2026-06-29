"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/content";

const columns = [
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "result", label: "Result" },
] as const;

export function CaseStudy({ project }: { project: Project }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={
        reduce
          ? undefined
          : {
              y: -3,
              boxShadow:
                "0 0 0 1px rgba(245,158,11,0.18), 0 8px 40px rgba(245,158,11,0.06), 0 2px 16px rgba(0,0,0,0.5)",
            }
      }
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group rounded-[8px] border border-border p-6 md:p-8"
      style={{
        background:
          "linear-gradient(145deg, var(--surface) 0%, var(--surface-2) 100%)",
      }}
    >
      {/* Top row */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <Link
          href={`/work/${project.slug}`}
          className="flex items-baseline gap-3"
        >
          <span className="font-mono text-[12px] text-accent">
            {project.index}
          </span>
          <h3 className="tracking-display font-sans text-[24px] font-semibold text-text transition-colors duration-150 group-hover:text-accent md:text-[28px]">
            {project.title}
          </h3>
        </Link>
        <span className="font-mono text-[12px] text-text-dim">
          {project.year}
        </span>
      </div>

      {/* P / A / R grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {columns.map((c) => (
          <div key={c.key}>
            <p className="section-label mb-2" style={{ fontSize: "10px" }}>
              {c.label}
            </p>
            <p className="text-[14px] leading-relaxed text-text-dim">
              {project[c.key]}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-4">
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
            case study <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
