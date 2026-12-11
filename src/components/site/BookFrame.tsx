import type { ReactNode } from "react";

export function BookFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`book-paper frame-box ${className}`}>{children}</div>;
}
