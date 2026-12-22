import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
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
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  size?: ButtonSize;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      href={href}
      className={buttonClassNames(variant, className, size)}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
