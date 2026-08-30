import { type ButtonHTMLAttributes } from "react";

type BracketButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "light" | "dark";
};

export function BracketButton({
  variant = "dark",
  className = "",
  children,
  ...props
}: BracketButtonProps) {
  const base =
    "inline-flex items-center justify-center shrink-0 whitespace-nowrap h-10 px-6 font-inter text-[0.75rem] tracking-[0.08em] bg-transparent transition-colors cursor-pointer";

  const variants = {
    light:
      "border border-white/65 text-white hover:bg-white/12",
    dark:
      "border border-[hsl(var(--foreground))]/40 text-[hsl(var(--foreground))] hover:bg-[hsl(var(--foreground))]/6",
  };

  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
