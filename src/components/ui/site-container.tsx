import type { ReactNode } from "react";
import styles from "./site-container.module.css";

export function SiteContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${styles.container} ${className}`}>
      {children}
    </div>
  );
}
