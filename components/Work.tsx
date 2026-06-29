"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { CaseStudy } from "@/components/CaseStudy";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/content";

export function Work() {
  const reduce = useReducedMotion();
  const featured = projects.filter((p) => p.featured);
  const quick = projects.filter((p) => !p.featured);

  return (
    <Section id="work" label="~/work">
      <div className="space-y-6">
        {featured.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <CaseStudy project={p} />
          </Reveal>
        ))}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {quick.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <motion.div
            whileHover={reduce ? undefined : { x: 3 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="inline-block"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-text-dim transition-colors duration-150 hover:text-accent"
            >
              all projects <ArrowRight size={13} />
            </Link>
          </motion.div>
        </Reveal>
      </div>
    </Section>
  );
}
