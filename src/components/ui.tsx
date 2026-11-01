import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`button button-${variant} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  );
}
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${className}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`section-heading ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="section-title">{title.replaceAll("\\n", "\n")}</h2>
      {children && <div className="lead mt-5 max-w-2xl">{children}</div>}
    </div>
  );
}
export function FinalCTA({
  eyebrow = "LET’S MAKE WORK WORK BETTER",
  title = "Complex work. Clear next step.",
  description = "Tell us what you’re working through. We’ll find the right place to start.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="final-cta">
      <div className="container-shell relative grid gap-9 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Eyebrow className="text-white/70">{eyebrow}</Eyebrow>
          <h2 className="section-title max-w-2xl text-white">
            {title.replaceAll("\\n", "\n")}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            {description}
          </p>
        </div>
        <ButtonLink href="/contact" variant="light">
          Start a conversation
        </ButtonLink>
      </div>
    </section>
  );
}
