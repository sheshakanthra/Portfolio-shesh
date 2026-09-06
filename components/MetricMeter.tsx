"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectMetric } from "@/data/content";
import { EASE } from "@/lib/motion";

/** Evaluation numbers rendered as instrument meters. Values are verified, never invented. */
export function MetricMeters({ metrics }: { metrics: ProjectMetric[] }) {
  const reduce = useReducedMotion();

  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {metrics.map((m, i) => (
        <div key={m.label}>
          <dd className="tnum font-mono text-[22px] font-semibold leading-none text-text">
            {m.value}
          </dd>
          <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-surface-3">
            <motion.div
              className="meter-fill h-full rounded-full"
              initial={reduce ? { width: `${m.pct}%` } : { width: "0%" }}
              whileInView={{ width: `${m.pct}%` }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
            />
          </div>
          <dt className="mt-2 font-mono text-[10px] uppercase tracking-wider text-text-dim">
            {m.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}
