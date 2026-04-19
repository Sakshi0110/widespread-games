import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    tone?: "primary" | "secondary" | "ghost";
  }
>;

export function Button({
  children,
  className = "",
  tone = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`button button-${tone} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
