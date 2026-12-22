import type { ButtonHTMLAttributes } from "react";
import {
  buttonClassNames,
  type ButtonSize,
  type ButtonVariant,
} from "./button-classes";

export function Button({
  variant = "primary",
  className = "",
  size = "default",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      className={buttonClassNames(variant, className, size)}
      {...props}
    />
  );
}
