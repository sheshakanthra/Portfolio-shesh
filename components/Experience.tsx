"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { experience } from "@/data/content";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <Section id="experience" label="~/experience">
      <div className="relative ml-1 pl-6 md:pl-8">
        {/* Animated timeline line */}
        <motion.div
          aria-hidden
          className="absolute left-0 top-0 w-px origin-top bg-border"
          style={{ height: "100%" }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 1.4, ease: [0.22, 1, 0.36, 1] }
          }
        />

        <ol className="space-y-0">
          {experience.map((e, i) => (
            <motion.li
              key={`${e.company}-${i}`}
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pb-10 last:pb-0"
            >
              {/* Timeline dot */}
              <span
                className={`absolute -left-[31px] top-[5px] h-[9px] w-[9px] rounded-full border md:-left-[39px] ${
                  e.current
                    ? "border-accent bg-accent"
                    : "border-border-hover bg-surface-2"
                }`}
              >
                {e.current && (
                  <span
                    className="live-ping absolute inset-0 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                )}
              </span>

              <p className="tnum font-mono text-[11px] uppercase tracking-wider text-text-dim">
                {e.date}
                {e.current && (
                  <span className="ml-2 rounded-[3px] border border-accent/40 px-1.5 py-0.5 text-[9px] tracking-[0.14em] text-accent">
                    Active
                  </span>
                )}
              </p>
              <h3 className="tracking-display mt-1.5 font-sans text-[18px] font-semibold text-text">
                {e.role}
                <span className="ml-2 font-sans text-[16px] font-normal text-text-dim">
                  · {e.company}
                </span>
              </h3>
              <p className="mt-2.5 max-w-[62ch] text-[14px] leading-relaxed text-text-dim">
                {e.desc}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
