"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { AskTerminal } from "@/components/AskTerminal";
import { LocalTime } from "@/components/LocalTime";
import { profile, stats, currentlyBuilding } from "@/data/content";
import { scrambleFrame } from "@/lib/utils";
import { EASE, DUR } from "@/lib/motion";

function ScrambleName({ text }: { text: string }) {
  const reduce = useReducedMotion();
  // Initial state must match the server render (which can't see the media
  // query) — reduced-motion users get the settled name via the effect below.
  const [display, setDisplay] = React.useState("");
  const [settled, setSettled] = React.useState(false);

  React.useEffect(() => {
    if (reduce) {
      setDisplay(text);
      setSettled(true);
      return;
    }
    let raf = 0;
    const duration = 700;
    const start = performance.now();
    const loop = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setDisplay(scrambleFrame(text, p));
      if (p < 1) {
        raf = requestAnimationFrame(loop);
      } else {
        setDisplay(text);
        setSettled(true);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [text, reduce]);

  return (
    <span
      className={settled ? "text-text" : "text-accent"}
      aria-label={text}
      style={{ transition: "color 300ms ease" }}
    >
      {display || " "}
      <span className="cursor-blink ml-2 text-accent">_</span>
    </span>
  );
}

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const socials = [
  { label: "GitHub", href: (p: typeof profile) => p.github, icon: <Github size={17} />, external: true },
  { label: "LinkedIn", href: (p: typeof profile) => p.linkedin, icon: <Linkedin size={17} />, external: true },
  { label: "Email", href: (p: typeof profile) => `mailto:${p.email}`, icon: <Mail size={17} />, external: false },
] as const;

function MetaRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[84px_1fr] gap-3 border-t border-border py-2.5 first:border-t-0 lg:grid-cols-1 lg:gap-1 lg:border-t lg:first:border-t">
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-subtle">
        {label}
      </dt>
      <dd className="font-mono text-[11.5px] tracking-wide text-text-dim">{children}</dd>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
  };
  const t = { duration: DUR.slow, ease: EASE };

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1100px] flex-col justify-center px-6 pb-20 pt-28 md:px-10"
    >
      {/* Blueprint grid + warm focal depth */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grid-texture absolute inset-0" />
        <div
          className="absolute -left-[5%] top-[5%] h-[65%] w-[55%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <motion.div
        className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_180px] lg:gap-16"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* ── Main column ── */}
        <div className="min-w-0">
          <motion.span variants={item} transition={t} className="section-label">
            sheshakanth.ra
          </motion.span>

          <motion.h1
            variants={item}
            transition={t}
            className="font-display mt-6 font-bold uppercase leading-[0.92] text-text"
            style={{ fontSize: "clamp(40px, 6.4vw, 86px)" }}
          >
            <ScrambleName text={profile.name} />
          </motion.h1>

          <motion.p
            variants={item}
            transition={t}
            className="mt-6 font-mono text-[13px] uppercase tracking-widest text-text-dim"
          >
            {profile.role}
          </motion.p>

          <motion.p
            variants={item}
            transition={t}
            className="mt-5 max-w-[520px] text-balance font-sans text-[20px] leading-[1.5] text-text"
          >
            {profile.tagline}{" "}
            <span className="text-text-dim">
              Multi-agent RAG, on-device vision, and full-stack products — deployed, not demoed.
            </span>
          </motion.p>

          {/* The live agent — signature interaction */}
          <motion.div variants={item} transition={t} className="mt-9">
            <AskTerminal />
          </motion.div>

          {/* Stat strip */}
          <motion.div
            variants={item}
            transition={t}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] text-text-dim"
          >
            {stats.map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <span aria-hidden className="select-none text-border-hover">·</span>}
                <span>
                  <span className={`tnum ${s.accent ? "font-medium text-accent" : "text-text"}`}>
                    {s.value}
                  </span>{" "}
                  {s.label}
                </span>
              </React.Fragment>
            ))}
          </motion.div>

          {/* Status + socials */}
          <motion.div
            variants={item}
            transition={t}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <span className="flex items-center gap-2 font-mono text-[12px] text-text">
              <span className="relative inline-flex h-2 w-2">
                <span className="live-ping absolute inline-flex h-full w-full" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
              </span>
              {profile.status}
            </span>

            <span className="flex items-center gap-4">
              {socials.map(({ label, href, icon, external }) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.18, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: DUR.fast, ease: "easeOut" }}
                >
                  <Link
                    href={href(profile)}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="block text-text-dim transition-colors duration-150 hover:text-accent"
                  >
                    {icon}
                  </Link>
                </motion.div>
              ))}
            </span>
          </motion.div>
        </div>

        {/* ── Telemetry column (lg+) ── */}
        <motion.dl
          variants={item}
          transition={t}
          className="hidden self-start lg:block lg:pt-24"
        >
          <MetaRow label="Location">
            {profile.location}
            <br />
            <span className="tnum text-text-subtle">{profile.coords}</span>
          </MetaRow>
          <MetaRow label="Local time">
            <LocalTime className="tnum" />
          </MetaRow>
          <MetaRow label="Focus">
            Agentic systems
            <br />
            RAG · full-stack
          </MetaRow>
          <MetaRow label="Now building">
            <span className="text-accent">{currentlyBuilding.name}</span>
            <br />
            {currentlyBuilding.desc}
          </MetaRow>
        </motion.dl>
      </motion.div>

      {/* Scroll invitation */}
      <motion.button
        aria-label="Scroll to about section"
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: DUR.slow, ease: EASE }}
        className="group absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-subtle transition-colors group-hover:text-text-dim">
          Scroll
        </span>
        <span className="relative h-8 w-px overflow-hidden bg-border">
          <motion.span
            className="absolute left-0 top-0 h-3 w-px bg-accent"
            animate={reduce ? undefined : { y: [-12, 32] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
          />
        </span>
      </motion.button>
    </section>
  );
}
