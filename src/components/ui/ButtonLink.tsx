import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  brand: "bg-brand text-white hover:bg-brand-dark",
  leaf: "bg-leaf text-brand-deep hover:bg-leaf-light",
  outline: "border-[1.5px] border-brand text-brand hover:bg-brand hover:text-white",
  outlineLight: "border-[1.5px] border-white/60 text-white hover:bg-white/10",
  white: "bg-white text-brand hover:bg-pale",
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "brand", size: "md" | "sm" = "md") =>
  `inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-colors ${
    size === "md" ? "px-6 py-3.5 text-[15px]" : "px-4 py-2.5 text-sm"
  } ${variants[variant]}`;

type Props = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: "md" | "sm"; external?: boolean };

/** Pill-shaped link button. `external` opens in a new tab (e.g. WhatsApp). */
export function ButtonLink({ variant = "brand", size = "md", external, className = "", ...props }: Props) {
  const extra = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <Link {...props} {...extra} className={`${buttonClass(variant, size)} ${className}`} />;
}
