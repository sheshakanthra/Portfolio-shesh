import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[5px] border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text-dim",
        "transition-colors duration-150 hover:border-border-hover hover:text-text",
        className
      )}
      {...props}
    />
  );
}
