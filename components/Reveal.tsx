"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import * as React from "react";
import { EASE, DUR } from "@/lib/motion";

const variants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

/**
 * Fade + rise on scroll. Renders identically on server and client —
 * MotionConfig reducedMotion="user" strips the translate for users who
 * prefer reduced motion, and the transition collapses to near-instant.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={variants}
      transition={{ duration: reduce ? 0 : DUR.slow, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </MotionTag>
  );
}
