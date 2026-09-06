import Link from "next/link";
import { profile } from "@/data/content";
import { LocalTime } from "@/components/LocalTime";

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-border">
      {/* Telemetry strip */}
      <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-x-6 gap-y-5 px-6 py-8 font-mono text-[11px] uppercase tracking-wider text-text-dim md:grid-cols-4 md:px-10">
        <div>
          <p className="text-text-subtle">Location</p>
          <p className="mt-1.5 text-text">{profile.location}</p>
          <p className="tnum mt-0.5">{profile.coords}</p>
        </div>
        <div>
          <p className="text-text-subtle">Local time</p>
          <p className="mt-1.5">
            <LocalTime className="tnum text-text" />
          </p>
        </div>
        <div>
          <p className="text-text-subtle">Status</p>
          <p className="mt-1.5 flex items-center gap-2 text-text">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-live" />
            {profile.status}
          </p>
        </div>
        <div>
          <p className="text-text-subtle">Elsewhere</p>
          <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
            <Link
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text transition-colors duration-150 hover:text-accent"
            >
              GitHub
            </Link>
            <Link
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text transition-colors duration-150 hover:text-accent"
            >
              LinkedIn
            </Link>
            <Link
              href={`mailto:${profile.email}`}
              className="text-text transition-colors duration-150 hover:text-accent"
            >
              Email
            </Link>
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-2 px-6 py-4 font-mono text-[11px] uppercase tracking-wider text-text-subtle md:flex-row md:items-center md:px-10">
          <p>© 2026 {profile.name}</p>
          <p>Designed &amp; built by hand · Next.js on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
