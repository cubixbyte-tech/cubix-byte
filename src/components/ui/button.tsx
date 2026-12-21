import type { ButtonHTMLAttributes } from "react";
import { buttonClassNames, type ButtonVariant } from "./button-classes";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={buttonClassNames(variant, className)}
      {...props}
    />
  );
}
