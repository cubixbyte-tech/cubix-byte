"use client";

import Link from "next/link";
import type { MouseEventHandler } from "react";

export function BrandLink({
  light = false,
  onClick,
}: {
  light?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      className={`brand-lockup${light ? " brand-lockup-light" : ""}`}
      href="/"
      aria-label="CubixByte home"
      onClick={onClick}
    >
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-name">
        Cubix<span>Byte</span>
      </span>
    </Link>
  );
}
