import type { ReactNode } from "react";

function Rod() {
  return (
    <div aria-hidden className="relative -my-2.5 w-3 shrink-0 sm:-my-3 sm:w-4">
      <div className="absolute inset-x-0 top-0 h-2.5 bg-primary sm:h-3" />
      <div className="absolute inset-x-0 top-2.5 bottom-2.5 bg-linear-to-r from-ink via-muted-foreground/50 to-ink sm:top-3 sm:bottom-3" />
      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-primary sm:h-3" />
    </div>
  );
}

// A short hand scroll opened flat: a rod at each end, ruled along the top and bottom.
export function HandScroll({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-stretch ${className}`}>
      <Rod />
      <div className="paper-surface min-w-0 flex-1 py-1.5">
        <div className="h-full border-y border-primary/40">{children}</div>
      </div>
      <Rod />
    </div>
  );
}
