import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ButtonStyle = {
  variant?: "primary" | "secondary" | "quiet";
  size?: "default" | "compact";
};

const variants = {
  primary: "border-red bg-red text-white hover:-translate-y-px",
  secondary: "border-ink text-ink hover:-translate-y-px",
  quiet: "border-line bg-card text-ink",
};

const sizes = {
  default: "min-h-[46px] px-5",
  compact: "min-h-10 px-4",
};

/** Pill styles, for links that look like buttons. */
export function buttonStyles({
  variant = "primary",
  size = "default",
}: ButtonStyle = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-medium whitespace-nowrap",
    variants[variant],
    sizes[size],
  );
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonStyle & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}
