import Link from "next/link";
import type { ReactNode } from "react";
import {
  buttonClassNames,
  type ButtonSize,
  type ButtonVariant,
} from "./button-classes";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  size = "default",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  size?: ButtonSize;
}) {
  return (
    <Link
      href={href}
      className={buttonClassNames(variant, className, size)}
    >
      {children}
    </Link>
  );
}
