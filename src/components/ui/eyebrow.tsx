import type { ReactNode } from "react";

export function Eyebrow({ children, light = false }: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`eyebrow typography-label ${light ? "text-foreground-inverse" : "text-muted-foreground"}`}
    >
      {children}
    </p>
  );
}
