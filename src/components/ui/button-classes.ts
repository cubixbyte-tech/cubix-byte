export type ButtonVariant = "primary" | "outline" | "light" | "dark" | "quiet";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-brand text-white shadow-button hover:bg-brand-hover hover:shadow-button-hover",
  outline:
    "border-line-strong bg-white text-ink hover:border-line-hover hover:bg-brand-wash",
  light:
    "border-white/20 bg-white text-ink hover:bg-brand-soft",
  dark:
    "border-transparent bg-ink text-white hover:bg-ink-hover",
  quiet:
    "border-line bg-white text-muted hover:bg-wash",
};

export function buttonClassNames(
  variant: ButtonVariant = "primary",
  className = "",
) {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-control border px-5 py-3 text-center text-button transition duration-200 hover:-translate-y-px disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`;
}
