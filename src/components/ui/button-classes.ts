export type ButtonVariant = "primary" | "outline" | "light" | "dark" | "quiet";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-[#2563eb] text-white shadow-[0_8px_18px_rgba(37,99,235,0.18)] hover:bg-[#1d4ed8] hover:shadow-[0_10px_24px_rgba(37,99,235,0.24)]",
  outline:
    "border-[#d7dde7] bg-white text-[#0b0f19] hover:border-[#9bb2dd] hover:bg-[#f8faff]",
  light:
    "border-white/20 bg-white text-[#0b0f19] hover:bg-[#eaf1ff]",
  dark:
    "border-transparent bg-[#0b0f19] text-white hover:bg-[#26364e]",
  quiet:
    "border-[#e5e9f0] bg-white text-[#526179] hover:bg-[#f7f9fc]",
};

export function buttonClassNames(
  variant: ButtonVariant = "primary",
  className = "",
) {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] border px-5 py-3 text-center text-[13px] leading-tight font-bold transition duration-200 hover:-translate-y-px disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`;
}
