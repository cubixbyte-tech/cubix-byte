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
      className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="shrink-0 text-primary"
      />
    </Link>
  );
}
