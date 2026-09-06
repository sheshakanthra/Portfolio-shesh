"use client";

import * as React from "react";
import { profile } from "@/data/content";

/** Live clock in Sheshakanth's timezone. Renders nothing until mounted to avoid hydration drift. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: profile.timezone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {time ?? "--:--:--"} <span className="text-text-subtle">{profile.utcOffset}</span>
    </span>
  );
}
