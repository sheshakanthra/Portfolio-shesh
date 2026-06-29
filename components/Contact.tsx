"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/content";

type State = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const reduce = useReducedMotion();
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
    <Section id="contact" label="~/contact">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* Left */}
        <Reveal>
          <h2 className="tracking-display max-w-[14ch] font-sans text-[32px] font-semibold leading-tight text-text md:text-[40px]">
            Got a problem worth solving? Let&apos;s talk.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-text-dim">
            Open to internships, freelance, and interesting problems. I reply
            within 24 hours.
          </p>

          <div className="mt-8 space-y-3 font-mono text-[13px]">
            {contactLinks.map(({ href, icon, label, external }) => (
              <motion.div
                key={label}
                whileHover={reduce ? undefined : { x: 3 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                <Link
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2.5 text-text-dim transition-colors duration-150 hover:text-accent"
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
                className="font-mono text-[11px] uppercase tracking-wider text-text-dim"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-2 w-full resize-none rounded-[8px] border border-border bg-surface px-3.5 py-2.5 text-[14px] text-text placeholder:text-text-dim/40 transition-all duration-200 focus:border-accent/50 focus:outline-none focus:shadow-[0_0_0_3px_rgba(245,158,11,0.08)]"
                placeholder="What are you building?"
              />
            </div>

            <motion.button
              type="submit"
              disabled={state === "sending"}
              whileHover={reduce ? undefined : { scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.12 }}
              className="inline-flex items-center gap-2 rounded-[8px] border border-accent bg-accent px-5 py-2.5 font-mono text-[13px] font-medium text-base transition-colors duration-150 hover:bg-accent-dim hover:border-accent-dim disabled:opacity-60"
            >
              {state === "sending" ? "Sending…" : "Send message"}{" "}
              <ArrowRight size={14} />
            </motion.button>

            {state === "sent" && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-[13px] text-live"
              >
                Sent. I&apos;ll be in touch.
              </motion.p>
            )}
            {state === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-[13px] text-accent"
              >
                Something failed — email me at {profile.email}.
              </motion.p>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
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
        className="font-mono text-[11px] uppercase tracking-wider text-text-dim"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete="off"
        className="mt-2 w-full rounded-[8px] border border-border bg-surface px-3.5 py-2.5 text-[14px] text-text placeholder:text-text-dim/40 transition-all duration-200 focus:border-accent/50 focus:outline-none focus:shadow-[0_0_0_3px_rgba(245,158,11,0.08)]"
      />
    </div>
  );
}
