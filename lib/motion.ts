import type { Variants, Transition } from "framer-motion";

/**
 * Centralized motion language — one easing, three durations.
 * Every animated component draws from here so motion feels physically
 * coherent across the site. Mirrors the CSS vars in globals.css.
 */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  fast: 0.15,
  base: 0.3,
  slow: 0.55,
} as const;

export const enter: Transition = { duration: DUR.slow, ease: EASE };

export const rise: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

export const stagger = (delayChildren = 0.05, staggerChildren = 0.09): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});
