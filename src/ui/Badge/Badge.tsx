import { cn } from "~utils/cn";

import type { BadgeProps } from "./Badge.types";

export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-purple-100 px-2 py-1 text-xs font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}
