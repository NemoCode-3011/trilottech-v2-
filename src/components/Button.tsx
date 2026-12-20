import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../lib/cn";

type Props = {
  // primary/secondary/text sit on dark sections; dark/outlineDark on light or yellow ones
  variant?: "primary" | "secondary" | "text" | "dark" | "outlineDark";
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
  // Works on all three kinds (link, external link, button), e.g. to close the mobile menu
  onClick?: () => void;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children" | "onClick">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.9375rem] font-bold transition-colors duration-200";

const variants = {
  // The yellow pill: one main action per section
  primary: "bg-yellow text-ink hover:bg-yellow-hover",
  secondary: "border-[1.5px] border-ice text-ice hover:bg-ice hover:text-ink",
  // A quiet underlined link, for the second action next to a pill
  text: "rounded-none px-0 py-0 text-ice underline decoration-[1.5px] underline-offset-[6px] hover:text-yellow",
  dark: "bg-ink text-yellow hover:bg-noir",
  outlineDark:
    "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-ice px-4 py-2 text-xs",
};

export function Button({
  variant = "primary",
  to,
  href,
  className,
  children,
  onClick,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], className);

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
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
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}