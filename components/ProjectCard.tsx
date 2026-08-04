"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/content";

export function ProjectCard({ project }: { project: Project }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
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
      className="group flex h-full flex-col rounded-[8px] border border-border p-5"
      style={{
        background:
          "linear-gradient(145deg, var(--surface) 0%, var(--surface-2) 100%)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/work/${project.slug}`}
          className="font-sans text-[18px] font-semibold text-text transition-colors duration-150 group-hover:text-accent"
        >
          {project.title}
        </Link>
        <span className="shrink-0 font-mono text-[12px] text-text-dim">
          {project.year}
        </span>
      </div>

      <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-text-dim">
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-border pt-3 font-mono text-[12px]">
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
          className="ml-auto inline-flex items-center gap-1 text-text-dim transition-colors duration-150 hover:text-accent"
        >
          case study <ArrowUpRight size={13} />
        </Link>
      </div>
    </motion.div>
  );
}
