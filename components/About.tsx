"use client";

import * as React from "react";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { aboutBio, currentlyBuilding, skills, projects } from "@/data/content";
import { cn } from "@/lib/utils";

/** Projects that actually use a given technology — matched against real project data, never asserted. */
function relatedProjects(item: string): string[] {
  const needle = item.toLowerCase().replace(/s$/, "");
  return projects
    .filter((p) => {
      const haystack = [p.tech.join(" "), p.summary, p.approach].join(" ").toLowerCase();
      return haystack.includes(needle);
    })
    .map((p) => p.title);
}

export function About() {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const related = hovered ? relatedProjects(hovered) : [];

  return (
    <Section id="about" label="~/about">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
        {/* Left — bio */}
        <Reveal className="md:col-span-3">
          <h2 className="font-display max-w-[16ch] text-[clamp(28px,4.5vw,40px)] font-bold uppercase leading-[1.05] text-text">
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

        {/* Right — stack matrix */}
        <Reveal className="md:col-span-2" delay={0.1}>
          <div
            className="panel-fill crosshair overflow-hidden rounded-[8px] border border-border"
          >
            {skills.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-[72px_1fr] gap-3 border-b border-border px-4 py-3"
              >
                <span className="pt-1 font-mono text-[10px] uppercase tracking-wider text-text-dim">
                  {row.category}
                </span>
                <span className="flex flex-wrap gap-x-1 gap-y-1 text-[13px] leading-relaxed">
                  {row.items.map((tech, i) => {
                    const hasLinks = relatedProjects(tech).length > 0;
                    return (
                      <React.Fragment key={tech}>
                        {i > 0 && <span className="select-none text-text-subtle">·</span>}
                        <button
                          type="button"
                          onMouseEnter={() => setHovered(tech)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(tech)}
                          onBlur={() => setHovered(null)}
                          className={cn(
                            "transition-colors duration-150",
                            hovered === tech
                              ? "text-accent"
                              : hasLinks
                                ? "text-text underline decoration-text-subtle decoration-dotted underline-offset-4 hover:text-accent"
                                : "cursor-default text-text"
                          )}
                        >
                          {tech}
                        </button>
                      </React.Fragment>
                    );
                  })}
                </span>
              </div>
            ))}

            {/* Trace line — where the hovered tech shows up in real work */}
            <div className="min-h-[42px] px-4 py-3 font-mono text-[11px]" aria-live="polite">
              {hovered && related.length > 0 ? (
                <span className="text-text-dim">
                  <span className="text-accent">{hovered}</span> → shipped in{" "}
                  <span className="text-text">{related.join(" · ")}</span>
                </span>
              ) : hovered ? (
                <span className="text-text-subtle">
                  {hovered} — part of the day-to-day toolkit
                </span>
              ) : (
                <span className="text-text-subtle">
                  Hover a technology to trace it to shipped work
                </span>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
