import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "light" | "dark" | "quiet";
export type ButtonSize = "default" | "small" | "compact";

const variants: Record<ButtonVariant, string> = {
  primary:
    "rounded-full border-transparent bg-primary text-primary-foreground hover:bg-primary-hover",
  outline:
    "rounded-full border-border-strong bg-surface text-foreground hover:bg-surface-muted",
  light:
    "rounded-full border-border-strong bg-surface text-foreground hover:bg-surface-muted",
  dark:
    "rounded-full border-transparent bg-deep-forest text-foreground-inverse hover:bg-forest",
  quiet:
    "rounded-full border-transparent bg-transparent text-foreground hover:bg-surface-muted",
};

const sizes: Record<ButtonSize, string> = {
  default: "min-h-11 px-5 py-2.5 text-sm font-semibold",
  small: "min-h-9 px-4 py-2 text-xs font-semibold",
  compact: "min-h-11 px-5 py-2.5 text-sm font-semibold",
};

export function buttonClassNames(
  variant: ButtonVariant = "primary",
  className = "",
  size: ButtonSize = "default",
) {
  return cn(
    "inline-flex items-center justify-center gap-2 border text-center font-sans transition-colors duration-normal ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-60",
    sizes[size],
    variants[variant],
    className,
  );
}
