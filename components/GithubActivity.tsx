"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/content";
import { timeAgo } from "@/lib/utils";
import { EASE } from "@/lib/motion";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type ContribData = {
  total: number;
  days: Day[];
  streak: number;
  source?: "graphql" | "events" | "empty";
};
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

function SkeletonGrid() {
  return (
    <div className="flex gap-[3px]" aria-hidden>
      {Array.from({ length: 52 }).map((_, w) => (
        <div key={w} className="flex flex-col gap-[3px]">
          {Array.from({ length: 7 }).map((__, d) => (
            <span key={d} className="skeleton h-[11px] w-[11px] rounded-[2px]" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function GithubActivity() {
  const reduce = useReducedMotion();
  const [contrib, setContrib] = React.useState<ContribData | null | "error">(null);
  const [commits, setCommits] = React.useState<Commit[] | null>(null);

  React.useEffect(() => {
    let alive = true;
    fetch("/api/github/contributions")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setContrib(d))
      .catch(() => alive && setContrib("error"));
    fetch("/api/github/commits")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setCommits(d.commits ?? []))
      .catch(() => alive && setCommits([]));
    return () => {
      alive = false;
    };
  }, []);

  const loading = contrib === null;
  // A dead feed and an error look the same to a visitor — treat both honestly.
  const offline =
    contrib === "error" ||
    (contrib !== null && (contrib.source === "empty" || contrib.total === 0));
  const data = !loading && !offline ? (contrib as ContribData) : null;
  const weeks = data ? intoWeeks(data.days) : [];
  const lastCommitAgo = commits && commits.length ? timeAgo(commits[0].date) : null;

  return (
    <Section id="activity" label="~/activity">
      <Reveal>
        <h2 className="font-display text-[clamp(28px,4.5vw,42px)] font-bold uppercase leading-tight text-text">
          Field Notes
        </h2>
        <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-text-dim">
          Live from GitHub — commit by commit
        </p>
      </Reveal>

      {/* Heatmap */}
      <Reveal delay={0.05}>
        <div className="mt-8 overflow-x-auto pb-2">
          {loading && <SkeletonGrid />}

          {offline && (
            <div className="crosshair flex min-h-[92px] max-w-[560px] items-center rounded-[8px] border border-border px-5 py-4">
              <p className="font-mono text-[12px] leading-relaxed text-text-dim">
                <span className="text-text-subtle">contribution telemetry offline —</span>{" "}
                the live graph is on{" "}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text underline decoration-text-subtle underline-offset-4 transition-colors hover:text-accent"
                >
                  github.com/{profile.githubUser}
                </a>
              </p>
            </div>
          )}

          {data && (
            <div className="flex gap-[3px]">
              {weeks.map((week, w) => (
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
          )}
        </div>
      </Reveal>

      {/* Stats row — only claims the data supports */}
      {data && (
        <Reveal delay={0.08}>
          <p className="mt-5 font-mono text-[12px] text-text-dim">
            <span className="tnum text-text">{data.total}</span> contributions
            {data.streak > 0 && (
              <>
                {" · "}
                <span className="tnum font-medium text-accent">{data.streak}</span>-day streak
              </>
            )}
            {lastCommitAgo && <> · last commit {lastCommitAgo}</>}
            {data.source === "events" && (
              <span className="text-text-subtle"> · approximated from public events</span>
            )}
          </p>
        </Reveal>
      )}

      {/* Commit feed */}
      <Reveal delay={0.1}>
        <div
          className="panel-fill crosshair mt-8 overflow-hidden rounded-[8px] border border-border"
        >
          <div className="border-b border-border px-4 py-2.5">
            <span className="section-label" style={{ fontSize: "10px" }}>
              Recent Commits
            </span>
          </div>
          <div className="space-y-1 px-4 py-3 font-mono text-[12.5px]">
            {commits === null && (
              <div className="space-y-2 py-1" aria-label="Loading recent commits">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="skeleton h-[14px] w-full max-w-[420px]" />
                ))}
              </div>
            )}
            {commits && commits.length === 0 && (
              <p className="py-1 text-text-dim">
                No public pushes in the last window — the full history is on{" "}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text underline decoration-text-subtle underline-offset-4 transition-colors hover:text-accent"
                >
                  GitHub
                </a>
                .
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
                transition={{ duration: 0.35, delay: i * 0.07, ease: EASE }}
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
