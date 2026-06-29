import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind-aware className combiner. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Compact "time ago" formatter, e.g. "3h ago", "2d ago". */
export function timeAgo(input: string | number | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (Number.isNaN(seconds)) return "";
  if (seconds < 45) return "just now";
  const units: [number, string][] = [
    [60, "s"],
    [60, "m"],
    [24, "h"],
    [7, "d"],
    [4.34524, "w"],
    [12, "mo"],
    [Number.POSITIVE_INFINITY, "y"],
  ];
  let value = seconds;
  let unit = "s";
  for (let i = 0; i < units.length; i++) {
    const [div, label] = units[i];
    if (value < div) {
      unit = label;
      break;
    }
    value = value / div;
    unit = label;
  }
  return `${Math.max(1, Math.floor(value))}${unit} ago`;
}

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#________";

/**
 * Returns a single scrambled frame for a target string given progress 0..1.
 * Settled characters are revealed left-to-right; the rest are randomized.
 */
export function scrambleFrame(target: string, progress: number): string {
  const revealCount = Math.floor(progress * target.length);
  let out = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (ch === " ") {
      out += " ";
    } else if (i < revealCount) {
      out += ch;
    } else {
      out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    }
  }
  return out;
}

/** Promise-based delay. */
export function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
