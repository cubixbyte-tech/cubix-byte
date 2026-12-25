import Link from "next/link";
import Image from "next/image";
import type { MouseEventHandler } from "react";

/** Typographic lockup used in the approved navigation reference. */
export function BrandLink({
  onClick,
}: {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      className="inline-flex shrink-0 items-center rounded-sm font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.055em] text-foreground whitespace-nowrap"
      href="/"
      aria-label="CubixByte home"
      onClick={onClick}
    >
      <Image src="/brand/png/wordmark.png" alt="CubixByte" width={160} height={33} priority />
    </Link>
  );
}
