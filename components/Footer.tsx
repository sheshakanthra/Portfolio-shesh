import Link from "next/link";
import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-wider text-text-dim">
          © 2026 {profile.name} · {profile.location}
        </p>
        <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider">
          <Link
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-dim transition-colors duration-150 hover:text-accent"
          >
            GitHub
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-dim transition-colors duration-150 hover:text-accent"
          >
            LinkedIn
          </Link>
          <Link
            href={`mailto:${profile.email}`}
            className="text-text-dim transition-colors duration-150 hover:text-accent"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
