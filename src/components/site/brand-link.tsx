import Link from "next/link";
import Image from "next/image";
import type { MouseEventHandler } from "react";

/** Original brand artwork with the name stacked beneath it. */
export function BrandLink({
  onClick,
}: {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      className="inline-flex shrink-0 flex-col items-center gap-1 rounded-sm py-1 font-display text-foreground whitespace-nowrap"
      href="/"
      aria-label="CubixByte home"
      onClick={onClick}
    >
      <Image src="/brand/png/logo-mark-transparent.png" alt="" width={40} height={40} priority />
      <span className="typography-body-small font-bold leading-none">Cubix<span className="text-muted-foreground">Byte</span></span>
    </Link>
  );
}
