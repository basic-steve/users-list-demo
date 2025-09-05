import type { RowProps } from "./Row.types";

export function Row({ label, children }: RowProps) {
  return (
    <div className="grid grid-cols-3 gap-2 border-b border-gray-200 py-1.5 last:border-none">
      <div className="col-span-1 text-sm text-zinc-500">{label}</div>
      <div className="col-span-2 wrap-anywhere">{children}</div>
    </div>
  );
}
