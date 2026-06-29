"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { recognitionStats, certifications } from "@/data/content";

function CountStat({
  value,
  label,
  accent,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(reduce ? value : "0");

  React.useEffect(() => {
    if (!inView || reduce) return;
    const match = value.match(/^([0-9.]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const num = parseFloat(match[1]);
    const suffix = match[2];
    const isFloat = match[1].includes(".");

    const ctrl = animate(0, num, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        setDisplay(
          (isFloat ? v.toFixed(1) : Math.round(v).toString()) + suffix
        );
      },
      onComplete: () => setDisplay(value),
    });
    return () => ctrl.stop();
  }, [inView, value, reduce]);

  return (
    <div
      ref={ref}
      className="rounded-[8px] border border-border p-6"
      style={{
        background:
          "linear-gradient(145deg, var(--surface) 0%, var(--surface-2) 100%)",
      }}
    >
      <p
        className={`tracking-display font-mono text-[44px] font-semibold leading-none ${
          accent ? "text-accent" : "text-text"
        }`}
      >
        {display}
      </p>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-text-dim">
        {label}
      </p>
    </div>
  );
}

export function Recognition() {
  return (
    <Section id="recognition" label="~/recognition">
      {/* Stat cards with counter animation */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {recognitionStats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07}>
            <CountStat value={s.value} label={s.label} accent={s.accent} />
          </Reveal>
        ))}
      </div>

      {/* Certifications */}
      <Reveal>
        <ul className="mt-10 divide-y divide-border border-t border-border">
          {certifications.map((c) => (
            <li
              key={c.index}
              className="flex flex-wrap items-baseline gap-3 py-3.5 transition-colors duration-150 hover:bg-surface/40"
            >
              <span className="font-mono text-[11px] text-accent/60">
                {c.index}
              </span>
              <span className="text-[14px] text-text">{c.name}</span>
              <span className="font-mono text-[12px] text-text-dim">
                — {c.issuer}
              </span>
              <span className="ml-auto font-mono text-[12px] text-text-dim">
                {c.year}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
