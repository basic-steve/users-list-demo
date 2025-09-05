import type { PropsWithChildren } from "react";

export function Layout({ children }: PropsWithChildren) {
  return <main className="mx-auto max-w-7xl">{children}</main>;
}
