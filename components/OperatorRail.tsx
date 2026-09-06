"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export type RailSection = { id: string; index: string; label: string };

/**
 * The operator rail — fixed left-edge telemetry for the homepage.
 * Encodes the page's actual structure: numbered sections, live position,
 * scroll progress. Functional, not decorative.
 */
export function OperatorRail({ sections }: { sections: RailSection[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState(sections[0]?.id ?? "");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry closest to the upper-middle of the viewport
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          const top = visible.reduce((a, b) =>
            Math.abs(a.boundingClientRect.top) < Math.abs(b.boundingClientRect.top) ? a : b
          );
          setActive(top.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <div className="flex items-stretch gap-3">
        {/* Progress track */}
        <div className="relative w-px self-stretch bg-border" aria-hidden>
          <motion.div
            className="absolute left-0 top-0 w-px origin-top bg-accent"
            style={{ height: "100%", scaleY: progress }}
          />
        </div>

        <ul className="flex flex-col gap-4 py-1">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group flex items-baseline gap-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors duration-300",
                    isActive ? "text-accent" : "text-text-subtle hover:text-text-dim"
                  )}
                >
                  <span className="tnum">{s.index}</span>
                  <span
                    className={cn(
                      "overflow-hidden whitespace-nowrap transition-all duration-300",
                      isActive
                        ? "max-w-[110px] opacity-100"
                        : "max-w-0 opacity-0 group-hover:max-w-[110px] group-hover:opacity-60"
                    )}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
