/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/contact">Book a visit</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   Side swap (from kopp's "11 buttons", Zachwyt): a slate rectangle
   with gently rounded corners and a round sage arrow at its end. On
   hover the round arrow shrinks away on the right while its twin grows
   on the left and the label slides across: two of everything, like
   the double b in the name.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: { bar: "bg-accent text-white", dot: "bg-[#a9cdb4] text-accent" },
  sage: { bar: "bg-brand text-white", dot: "bg-white text-brand" },
  light: { bar: "bg-white text-foreground", dot: "bg-brand text-white" },
  ghost: { bar: "bg-transparent text-foreground ring-2 ring-inset ring-foreground/20", dot: "bg-accent text-white" },
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group relative inline-flex items-center rounded-control font-semibold transition-[padding] duration-500 ease-site ${
    size === "lg" ? "min-h-14 pl-6 pr-[4.25rem] text-[17px] hover:pl-[4.25rem] hover:pr-6" : "min-h-12 pl-5 pr-[3.6rem] text-[15px] hover:pl-[3.6rem] hover:pr-5"
  } ${V[variant].bar}`;
}

const ARROW = (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const d = size === "lg" ? "size-10" : "size-9";
  const inner = (
    <>
      {arrow && (
        <span aria-hidden="true" className={`absolute left-2 top-1/2 grid -translate-y-1/2 scale-0 place-items-center rounded-full transition-transform delay-100 duration-500 ease-site group-hover:scale-100 ${d} ${V[variant].dot}`}>
          {ARROW}
        </span>
      )}
      <span className="py-2">{children}</span>
      {arrow && (
        <span aria-hidden="true" className={`absolute right-2 top-1/2 grid -translate-y-1/2 place-items-center rounded-full transition-transform duration-500 ease-site group-hover:scale-0 ${d} ${V[variant].dot}`}>
          {ARROW}
        </span>
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${arrow ? "" : "!px-6"} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
