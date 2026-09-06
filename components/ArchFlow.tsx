"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Renders a system's data flow as a chain of labelled nodes.
 * Derived from each project's stated approach — a diagram of what the
 * system actually does, not decoration.
 */
export function ArchFlow({ steps }: { steps: string[] }) {
  const reduce = useReducedMotion();
  const dur = (d: number) => (reduce ? 0 : d);

  return (
    <ol className="flex flex-wrap items-center gap-y-2" aria-label="System architecture">
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          {i > 0 && (
            <motion.span
              aria-hidden
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.09, duration: dur(0.3) }}
              className="mx-2 select-none font-mono text-[11px] text-text-subtle"
            >
              →
            </motion.span>
          )}
          <motion.li
            initial={reduce ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: reduce ? 0 : i * 0.09, duration: dur(0.4), ease: EASE }}
            className={`whitespace-nowrap rounded-[4px] border px-2 py-1 font-mono text-[10.5px] uppercase tracking-wide ${
              i === steps.length - 1
                ? "border-accent text-accent"
                : "border-border text-text-dim"
            }`}
          >
            {step}
          </motion.li>
        </React.Fragment>
      ))}
    </ol>
  );
}
