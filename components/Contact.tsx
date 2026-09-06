"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/content";

type State = "idle" | "sending" | "sent" | "error";

/**
 * The one inversion on the site: the ask happens on paper.
 * Everything else is console; the invitation to talk is a letter.
 */
export function Contact() {
  const [state, setState] = React.useState<State>("idle");
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!formspreeId) {
      setState("sent");
      form.reset();
      return;
    }

    setState("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setState("sent");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  const contactLinks = [
    { href: `mailto:${profile.email}`, icon: <Mail size={15} />, label: profile.email },
    { href: profile.github, icon: <Github size={15} />, label: `github.com/${profile.githubUser}`, external: true },
    { href: profile.linkedin, icon: <Linkedin size={15} />, label: "linkedin.com/in/sheshakanthra", external: true },
  ];

  return (
    <section id="contact" className="paper-zone bg-paper text-paper-text">
      <div className="mx-auto w-full max-w-[1100px] px-6 py-[clamp(80px,12vh,140px)] md:px-10">
        <span
          className="inline-flex items-center gap-[10px] font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-paper-dim"
        >
          <span aria-hidden className="inline-block h-px w-[22px] shrink-0 bg-accent-dim" />
          contact
        </span>

        <div className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left */}
          <Reveal>
            <h2 className="font-display max-w-[14ch] text-[clamp(32px,5vw,48px)] font-bold uppercase leading-[1.02]">
              Got a problem worth solving?
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-paper-dim">
              Open to internships, freelance, and interesting problems. I reply
              within 24 hours.
            </p>

            <div className="mt-8 space-y-3 font-mono text-[13px]">
              {contactLinks.map(({ href, icon, label, external }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                >
                  <Link
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2.5 text-paper-dim transition-colors duration-150 hover:text-paper-text"
                  >
                    {icon} {label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="space-y-4">
              <Field label="Name" name="name" type="text" required />
              <Field label="Email" name="email" type="email" required />
              <div>
                <label
                  htmlFor="message"
                  className="font-mono text-[11px] uppercase tracking-wider text-paper-dim"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="mt-2 w-full resize-none rounded-[8px] border border-paper-border bg-paper-2 px-3.5 py-2.5 text-[14px] text-paper-text placeholder:text-paper-subtle transition-all duration-200 focus:border-accent focus:outline-none focus:shadow-[0_0_0_3px_rgba(180,80,31,0.15)]"
                  placeholder="What are you building?"
                />
              </div>

              <motion.button
                type="submit"
                disabled={state === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.12 }}
                className="inline-flex items-center gap-2 rounded-[8px] border border-paper-text bg-paper-text px-5 py-2.5 font-mono text-[13px] font-medium text-paper transition-opacity duration-150 hover:opacity-85 disabled:opacity-60"
              >
                {state === "sending" ? "Sending…" : "Send message"}{" "}
                <ArrowRight size={14} />
              </motion.button>

              {state === "sent" && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-[13px] text-paper-text"
                >
                  Sent. I&apos;ll be in touch within 24 hours.
                </motion.p>
              )}
              {state === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-[13px] text-paper-text"
                >
                  That didn&apos;t send — email me directly at {profile.email}.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-mono text-[11px] uppercase tracking-wider text-paper-dim"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete="off"
        className="mt-2 w-full rounded-[8px] border border-paper-border bg-paper-2 px-3.5 py-2.5 text-[14px] text-paper-text placeholder:text-paper-subtle transition-all duration-200 focus:border-accent focus:outline-none focus:shadow-[0_0_0_3px_rgba(180,80,31,0.15)]"
      />
    </div>
  );
}
