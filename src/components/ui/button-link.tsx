import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClassNames, type ButtonVariant } from "./button-classes";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={buttonClassNames(variant, className)}
    >
      {children}
    </Link>
  );
}
