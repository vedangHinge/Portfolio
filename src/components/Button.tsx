import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Variant = "primary" | "ghost";

export const buttonClasses = (variant: Variant = "primary") =>
  [
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors",
    variant === "primary"
      ? "bg-accent text-white hover:bg-accentSoft"
      : "border border-borderSoft bg-transparent text-slate-200 hover:bg-panelSoft"
  ].join(" ");

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button className={`${buttonClasses(variant)} ${className}`} {...props}>
      {children}
    </button>
  );
}
