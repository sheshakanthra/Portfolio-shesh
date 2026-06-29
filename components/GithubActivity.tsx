"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { timeAgo } from "@/lib/utils";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type ContribData = { total: number; days: Day[]; streak: number };
type Commit = { message: string; repo: string; date: string; url: string };

const HEAT = [
  "var(--heat-0)",
  "var(--heat-1)",
  "var(--heat-2)",
  "var(--heat-3)",
  "var(--heat-4)",
];

function intoWeeks(days: Day[]): Day[][] {
  const weeks: Day[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  return weeks;
}

export function GithubActivity() {
  const reduce = useReducedMotion();
  const [contrib, setContrib] = React.useState<ContribData | null>(null);
  const [commits, setCommits] = React.useState<Commit[] | null>(null);

  React.useEffect(() => {
    let alive = true;
    fetch("/api/github/contributions")
      .then((r) => r.json())
      .then((d) => alive && setContrib(d))
      .catch(() => alive && setContrib({ total: 0, days: [], streak: 0 }));
    fetch("/api/github/commits")
      .then((r) => r.json())
      .then((d) => alive && setCommits(d.commits ?? []))
      .catch(() => alive && setCommits([]));
    return () => { alive = false; };
  }, []);

  const weeks = contrib ? intoWeeks(contrib.days) : [];
  const lastCommitAgo =
    commits && commits.length ? timeAgo(commits[0].date) : "—";

  return (
    <Section id="activity" label="~/activity">
      <Reveal>
        <h2 className="tracking-display font-sans text-[28px] font-semibold text-text">
          Field Notes
        </h2>
        <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-text-dim">
          a year, commit by commit
        </p>
      </Reveal>

      {/* Heatmap */}
      <Reveal delay={0.05}>
        <div className="mt-8 overflow-x-auto pb-2">
          <div className="flex gap-[3px]">
            {weeks.length === 0
              ? Array.from({ length: 52 }).map((_, w) => (
                  <div key={w} className="flex flex-col gap-[3px]">
                    {Array.from({ length: 7 }).map((__, d) => (
                      <span
                        key={d}
                        className="h-[11px] w-[11px] rounded-[2px]"
                        style={{ background: "var(--heat-0)" }}
                      />
                    ))}
                  </div>
                ))
              : weeks.map((week, w) => (
                  <div key={w} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <motion.span
                        key={day.date}
                        title={`${day.count} on ${day.date}`}
                        className="h-[11px] w-[11px] rounded-[2px]"
                        style={{ background: HEAT[day.level] }}
                        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.25,
                          delay: Math.min(w * 0.004, 0.35),
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </div>
                ))}
          </div>
        </div>
      </Reveal>

      {/* Stats row */}
      <Reveal delay={0.08}>
        <p className="mt-5 font-mono text-[12px] text-text-dim">
          <span className="text-text">{contrib?.total ?? "—"}</span>{" "}
          contributions ·{" "}
          <span className="text-accent font-medium">{contrib?.streak ?? 0}</span>-day
          streak · last commit {lastCommitAgo}
        </p>
      </Reveal>

      {/* Commit feed */}
      <Reveal delay={0.1}>
        <div
          className="mt-8 overflow-hidden rounded-[8px] border border-border"
          style={{
            background:
              "linear-gradient(160deg, var(--surface) 0%, var(--surface-2) 100%)",
          }}
        >
          <div className="border-b border-border px-4 py-2.5">
            <span className="section-label" style={{ fontSize: "10px" }}>
              Recent Commits
            </span>
          </div>
          <div className="space-y-1 px-4 py-3 font-mono text-[12.5px]">
            {commits === null && (
              <p className="py-1 text-text-dim">fetching recent pushes…</p>
            )}
            {commits && commits.length === 0 && (
              <p className="py-1 text-text-dim">
                no public push events in the last window.
              </p>
            )}
            {commits?.map((c, i) => (
              <motion.a
                key={c.url}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={reduce ? false : { opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline gap-2 truncate py-1 text-text-dim transition-colors duration-150 hover:text-text"
              >
                <span className="shrink-0 text-accent">↑</span>
                <span className="truncate">{c.message}</span>
                <span className="ml-auto shrink-0 text-text-subtle">
                  {c.repo} · {timeAgo(c.date)}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
