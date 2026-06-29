"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { aboutBio, currentlyBuilding, skills } from "@/data/content";

export function About() {
  const reduce = useReducedMotion();

  return (
    <Section id="about" label="~/about">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
        {/* Left — bio */}
        <Reveal className="md:col-span-3">
          <h2 className="tracking-display max-w-[16ch] font-sans text-[28px] font-semibold leading-tight text-text md:text-[34px]">
            Building at the intersection of AI and product.
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-text-dim">
            {aboutBio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <p className="mt-7 font-mono text-[12px] text-text-dim">
            {currentlyBuilding.label}{" "}
            <span className="text-accent">{currentlyBuilding.name}</span>
            <span className="text-text-dim"> — {currentlyBuilding.desc}</span>
          </p>
        </Reveal>

        {/* Right — skills */}
        <Reveal className="md:col-span-2" delay={0.1}>
          <div className="overflow-hidden rounded-[8px] border border-border"
            style={{ background: "linear-gradient(160deg, var(--surface) 0%, var(--surface-2) 100%)" }}
          >
            {skills.map((row, i) => (
              <motion.div
                key={row.category}
                whileHover={reduce ? undefined : { backgroundColor: "rgba(245,158,11,0.03)" }}
                transition={{ duration: 0.15 }}
                className={`grid grid-cols-3 gap-3 px-4 py-3 ${
                  i < skills.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="col-span-1 font-mono text-[10px] uppercase tracking-wider text-text-dim pt-0.5">
                  {row.category}
                </span>
                <span className="col-span-2 text-[13px] leading-relaxed text-text">
                  {row.items.join(" · ")}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
