import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  label,
  children,
  className,
  rail = true,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
  className?: string;
  rail?: boolean;
}) {
  const displayLabel = label.replace(/^~\//, "");

  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-[1100px] px-6 md:px-10",
        "py-[clamp(80px,12vh,140px)]",
        className
      )}
    >
      {rail && (
        <div
          aria-hidden
          className="pointer-events-none absolute left-6 top-0 hidden h-full w-px bg-border md:block"
        />
      )}
      <div className={rail ? "md:pl-12" : ""}>
        <span className="section-label">{displayLabel}</span>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function PathLabel({ children }: { children: React.ReactNode }) {
  return <span className="section-label select-none">{children}</span>;
}
