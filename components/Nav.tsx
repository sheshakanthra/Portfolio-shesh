"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/content";
import { cn } from "@/lib/utils";

export function Nav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const lastY = React.useRef(0);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y > lastY.current && y > 100) setHidden(true);
      else setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const openPalette = () =>
    window.dispatchEvent(new CustomEvent("command-palette:toggle"));

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-border bg-base/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-14 max-w-[1100px] items-center justify-between px-6 md:px-10">
          {/* Logotype */}
          <Link
            href="/"
            className="font-mono text-[15px] font-semibold tracking-tight text-text transition-opacity hover:opacity-70"
          >
            sr<span className="text-accent">_</span>
          </Link>

          {/* Center links (desktop) */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              const label = l.label.replace(/^~\//, "");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "nav-link font-mono text-[12px] tracking-wider uppercase transition-colors duration-150",
                    active ? "text-text" : "text-text-dim hover:text-text"
                  )}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-[4px] left-0 h-px w-full bg-accent"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              onClick={openPalette}
              className="hidden items-center gap-1.5 rounded-[5px] border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text-dim transition-colors hover:border-border-hover hover:text-text md:flex"
              aria-label="Open command palette"
            >
              <kbd className="font-mono">⌘</kbd>
              <kbd className="font-mono">K</kbd>
            </motion.button>

            <motion.div
              whileHover={reduce ? undefined : { scale: 1.15, y: -1 }}
              whileTap={reduce ? undefined : { scale: 0.92 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              <Link
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="block text-text-dim transition-colors duration-150 hover:text-accent"
              >
                <Github size={17} />
              </Link>
            </motion.div>

            <button
              onClick={() => setOpen(true)}
              className="text-text-dim transition-colors hover:text-text md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col bg-base/96 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-14 items-center justify-between px-6">
              <span className="font-mono text-[15px] font-semibold text-text">
                sr<span className="text-accent">_</span>
              </span>
              <motion.button
                whileTap={reduce ? undefined : { scale: 0.9 }}
                onClick={() => setOpen(false)}
                className="text-text-dim hover:text-text"
                aria-label="Close menu"
              >
                <X size={22} />
              </motion.button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-1 px-8 pb-24">
              {[{ label: "Home", href: "/" }, ...navLinks.map(l => ({ ...l, label: l.label.replace(/^~\//, "") }))].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={reduce ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block py-2 font-mono text-[28px] font-medium tracking-tight transition-colors",
                      isActive(l.href) ? "text-text" : "text-text-dim hover:text-accent"
                    )}
                  >
                    {l.label}
                    {isActive(l.href) && (
                      <span className="ml-2 text-accent">·</span>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
