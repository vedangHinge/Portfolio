import type { PropsWithChildren } from "react";

export default function Badge({ children }: PropsWithChildren) {
  return (
    <span className="rounded-full border border-borderSoft bg-panelSoft px-3 py-1 text-xs text-slate-300">
      {children}
    </span>
  );
}
