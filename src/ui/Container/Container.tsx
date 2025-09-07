import { cn } from "~utils/cn";

import type { ContainerProps } from "./Container.types";

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl", className)}>{children}</div>
  );
}
