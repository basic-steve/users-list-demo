import { cn } from "~utils/cn";

import type { CardProps } from "./Card.types";

export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg bg-white px-4 py-5 shadow-sm sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
