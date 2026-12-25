import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className="group/link inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-normal motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-focus-visible/link:translate-x-0.5"
      />
    </Link>
  );
}
