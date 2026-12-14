import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../lib/cn";

type Props = {
  // primary/secondary sit on dark sections, dark/outlineDark on white ones
  variant?: "primary" | "secondary" | "dark" | "outlineDark";
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-base px-5 py-3 text-sm font-semibold transition-colors duration-200";

const variants = {
  primary: "bg-blue text-white hover:bg-blue-hover",
  secondary: "border border-white/20 text-white hover:bg-white/10",
  dark: "bg-deep text-white hover:bg-blue",
  outlineDark:
    "border border-deep/20 text-deep hover:bg-deep hover:text-white px-4 py-2 text-xs",
};

export function Button({
  variant = "primary",
  to,
  href,
  className,
  children,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
