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
        setDisplay((isFloat ? v.toFixed(1) : Math.round(v).toString()) + suffix);
      },
      onComplete: () => setDisplay(value),
    });
    return () => ctrl.stop();
  }, [inView, value, reduce]);

  return (
    <div ref={ref} className="px-6 py-6 first:pl-0 sm:px-8">
      <p
        className={`tnum font-mono text-[clamp(34px,4vw,46px)] font-semibold leading-none ${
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
    <Section id="recognition" label="~/proof">
      {/* Stat readout — one instrument strip, not three floating cards */}
      <Reveal>
        <div className="flex flex-col divide-y divide-border border-y border-border sm:flex-row sm:divide-x sm:divide-y-0">
          {recognitionStats.map((s) => (
            <CountStat key={s.label} value={s.value} label={s.label} accent={s.accent} />
          ))}
        </div>
      </Reveal>

      {/* Certification ledger */}
      <Reveal delay={0.08}>
        <p className="section-label mt-12" style={{ fontSize: "10px" }}>
          Certifications
        </p>
        <ul className="mt-4 divide-y divide-border border-t border-border">
          {certifications.map((c) => (
            <li
              key={c.index}
              className="flex flex-wrap items-baseline gap-3 py-3.5 transition-colors duration-150 hover:bg-accent-wash"
            >
              <span className="tnum font-mono text-[11px] text-accent">{c.index}</span>
              <span className="text-[14px] text-text">{c.name}</span>
              <span className="font-mono text-[12px] text-text-dim">— {c.issuer}</span>
              <span className="tnum ml-auto font-mono text-[12px] text-text-dim">{c.year}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
