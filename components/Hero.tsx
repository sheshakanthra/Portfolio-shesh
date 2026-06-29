"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { AskTerminal } from "@/components/AskTerminal";
import { profile, stats } from "@/data/content";
import { scrambleFrame } from "@/lib/utils";

function ScrambleName({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(reduce ? text : "");
  const [settled, setSettled] = React.useState(reduce);

  React.useEffect(() => {
    if (reduce) return;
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
      {display || " "}
      <span className="cursor-blink ml-1 text-accent">_</span>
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

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
  };

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1100px] flex-col justify-center px-6 pt-28 pb-16 md:px-10"
    >
      {/* Ambient focal glow — warm depth without gradient */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-[5%] top-[5%] h-[65%] w-[55%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(245,158,11,0.065) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Gutter rail */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-6 top-0 hidden h-full w-px bg-border md:block"
      />

      <motion.div
        className="relative md:pl-12"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Eyebrow */}
        <motion.span
          variants={item}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="section-label"
        >
          sheshakanth.ra
        </motion.span>

        {/* Name */}
        <motion.h1
          variants={item}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="tracking-display mt-5 font-sans font-bold leading-[0.93]"
          style={{ fontSize: "clamp(52px, 8.5vw, 96px)" }}
        >
          <ScrambleName text={profile.name} />
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={item}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-mono text-[13px] tracking-widest uppercase text-text-dim"
        >
          {profile.role}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-[500px] text-balance font-sans text-[20px] leading-[1.5] text-text"
        >
          {profile.tagline}
        </motion.p>

        {/* Live agent */}
        <motion.div
          variants={item}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9"
        >
          <AskTerminal />
        </motion.div>

        {/* Stat strip */}
        <motion.div
          variants={item}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] text-text-dim"
        >
          {stats.map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && (
                <span className="select-none text-border">·</span>
              )}
              <span>
                <span className={s.accent ? "font-medium text-accent" : "text-text"}>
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
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
                whileHover={reduce ? undefined : { scale: 1.18, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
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
      </motion.div>
    </section>
  );
}
