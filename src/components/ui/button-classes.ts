export type ButtonVariant = "primary" | "outline" | "light" | "dark" | "quiet";
export type ButtonSize = "default" | "small" | "compact";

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

const sizes: Record<ButtonSize, string> = {
  default: "min-h-12 px-5 py-3 text-button",
  small: "min-h-11 px-4 py-0 text-xs",
  compact: "min-h-[45px] px-5 py-0 text-button",
};

export function buttonClassNames(
  variant: ButtonVariant = "primary",
  className = "",
  size: ButtonSize = "default",
) {
  return `inline-flex items-center justify-center gap-2 rounded-control border text-center transition duration-200 hover:-translate-y-px disabled:pointer-events-none disabled:opacity-60 ${sizes[size]} ${variants[variant]} ${className}`;
}
