"use client";

import { MotionConfig } from "framer-motion";

/**
 * reducedMotion="user" makes framer-motion honour prefers-reduced-motion
 * globally (transform/layout animations off, opacity fades kept).
 * Components must NOT branch their initial render on useReducedMotion() —
 * the server can't see the media query, so that causes hydration mismatches.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
