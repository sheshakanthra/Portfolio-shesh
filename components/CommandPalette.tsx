"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  FolderGit2,
  User,
  Mail,
  Copy,
  MessageSquare,
  Github,
  Linkedin,
} from "lucide-react";
import { profile } from "@/data/content";
import { ASK_FOCUS_EVENT } from "@/components/AskTerminal";

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onToggle = () => setOpen((o) => !o);
    window.addEventListener("keydown", onKey);
    window.addEventListener("command-palette:toggle", onToggle);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("command-palette:toggle", onToggle);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 60);
  };

  const go = (href: string) => run(() => router.push(href));
  const focusAsk = () =>
    run(() => {
      if (window.location.pathname !== "/") {
        router.push("/");
        setTimeout(
          () => window.dispatchEvent(new CustomEvent(ASK_FOCUS_EVENT)),
          400
        );
      } else {
        window.dispatchEvent(new CustomEvent(ASK_FOCUS_EVENT));
      }
    });
  const copyEmail = () =>
    run(() => navigator.clipboard?.writeText(profile.email));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-base/70 p-4 pt-[18vh] backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.97, opacity: 0, y: -8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] overflow-hidden rounded-[10px] border border-border shadow-2xl"
            style={{
              background:
                "linear-gradient(160deg, var(--surface) 0%, var(--surface-2) 100%)",
              boxShadow:
                "0 0 0 1px rgba(180,80,31,0.10), 0 24px 64px rgba(74,48,26,0.18)",
            }}
          >
            <Command label="Command palette" className="font-mono" loop>
              <div className="border-b border-border px-3">
                <Command.Input
                  autoFocus
                  placeholder="Type a command or search…"
                  className="h-12 w-full bg-transparent text-[13.5px] text-text placeholder:text-text-dim focus:outline-none"
                />
              </div>
              <Command.List className="max-h-[320px] overflow-y-auto p-1.5">
                <Command.Empty className="px-3 py-6 text-center text-[12px] text-text-dim">
                  No results.
                </Command.Empty>

                <Group heading="Navigation">
                  <Item onSelect={() => go("/")} icon={<Home size={14} />}>
                    Home
                  </Item>
                  <Item onSelect={() => go("/work")} icon={<FolderGit2 size={14} />}>
                    Work
                  </Item>
                  <Item onSelect={() => go("/about")} icon={<User size={14} />}>
                    About
                  </Item>
                  <Item onSelect={() => go("/contact")} icon={<Mail size={14} />}>
                    Contact
                  </Item>
                </Group>

                <Group heading="Actions">
                  <Item onSelect={copyEmail} icon={<Copy size={14} />}>
                    Copy email
                  </Item>
                  <Item onSelect={focusAsk} icon={<MessageSquare size={14} />}>
                    Ask the agent
                  </Item>
                </Group>

                <Group heading="Social">
                  <Item
                    onSelect={() => run(() => window.open(profile.github, "_blank"))}
                    icon={<Github size={14} />}
                  >
                    GitHub
                  </Item>
                  <Item
                    onSelect={() => run(() => window.open(profile.linkedin, "_blank"))}
                    icon={<Linkedin size={14} />}
                  >
                    LinkedIn
                  </Item>
                </Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Group({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <Command.Group
      heading={heading}
      className="mb-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-text-dim"
    >
      {children}
    </Command.Group>
  );
}

function Item({
  children,
  icon,
  onSelect,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-[6px] px-2.5 py-2 text-[13px] text-text-dim transition-colors data-[selected=true]:bg-surface-3 data-[selected=true]:text-text"
    >
      <span className="shrink-0 text-text-dim">{icon}</span>
      {children}
    </Command.Item>
  );
}
