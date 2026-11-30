import type { Metadata } from "next";
import { Crosshair, Layers3, MoveUpRight, Workflow } from "lucide-react";
import { ButtonLink, Eyebrow, FinalCTA } from "@/components/ui";

export const metadata: Metadata = {
  title: "About  Our focus and approach",
  description:
    "Persevere Precision builds practical software for complex operational work, with a focus on workforce management, practice operations, and AI automation.",
  alternates: { canonical: "https://persevereprecision.com/about" },
  openGraph: {
    title: "About  Our focus and approach | Persevere Precision",
    description:
      "Persevere Precision builds practical software for complex operational work, with a focus on workforce management, practice operations, and AI automation.",
    url: "https://persevereprecision.com/about",
  },
};

const areas = [
  {
    number: "01",
    title: "The work of managing people.",
    name: "Persevere HCM",
    text: "A full-stack human capital management platform bringing employee records, onboarding, attendance, leave, payroll workflows, talent, and workforce insight together.",
    href: "/products/hrms",
    color: "bg-blue-soft",
    label: "Human Capital Management",
  },
  {
    number: "02",
    title: "The work behind better practice operations.",
    name: "CPMS",
    text: "A practice management platform connecting the path from referral to reimbursement, with staff and payroll workflows alongside it.",
    href: "/products/cpms",
    color: "bg-green-soft",
    label: "Practice management · Private preview",
  },
  {
    number: "03",
    title: "The work that keeps repeating.",
    name: "AI agents & automation",
    text: "Custom solutions that explore conversational agents, calling workflows, and opportunities to connect repetitive business tasks.",
    href: "/solutions/ai-agents",
    color: "bg-coral-soft",
    label: "Custom solutions",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-shell pb-20 pt-16 md:pb-28 md:pt-24">
        <Eyebrow>About Persevere Precision</Eyebrow>
        <div className="mt-7 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-24">
          <h1 className="page-title">
            Complex work.
            <br />
            Considered software.
          </h1>
          <div>
            <p className="lead">
              We build software for the operations that keep organizations
              moving.
            </p>
            <p className="mt-5 text-base leading-8 text-muted">
              Our focus spans workforce management, healthcare practice
              operations, and AI automation. The common thread is practical:
              give complex work a clear path forward.
            </p>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-3 overflow-hidden rounded-2xl border border-line md:mt-20">
          {[
            {
              icon: Layers3,
              name: "People",
              text: "Workforce management",
              color: "bg-blue-soft text-body",
            },
            {
              icon: Crosshair,
              name: "Practices",
              text: "Healthcare operations",
              color: "bg-green-soft text-body",
            },
            {
              icon: Workflow,
              name: "Automation",
              text: "AI & business workflows",
              color: "bg-coral-soft text-body",
            },
          ].map(({ icon: Icon, name, text, color }) => (
            <div
              key={name}
              className={`flex min-h-40 min-w-0 flex-col justify-between border-r border-line p-3 last:border-r-0 sm:p-7 md:min-h-52 md:p-9 ${color}`}
            >
              <Icon size={28} strokeWidth={1.4} />
              <div className="mt-7">
                <h2 className="text-sm font-semibold tracking-tight sm:text-xl">
                  {name}
                </h2>
                <p className="mt-2 break-words text-[14px] leading-5 sm:text-sm">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white section-pad">
        <div className="container-shell">
          <div className="grid gap-8 md:grid-cols-[0.6fr_1.4fr] md:gap-20">
            <Eyebrow>What guides us</Eyebrow>
            <div>
              <h2 className="section-title max-w-2xl">
                Software should make the next step clearer.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
                Operational work rarely belongs to just one person or one
                screen. It moves between teams, decisions, and systems. We
                approach product design with that whole journey in view.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-8 border-t border-line pt-9 md:grid-cols-3 md:gap-12">
            {[
              {
                title: "Start with the actual work.",
                text: "Understand the task, the information involved, and the people responsible before deciding what the interface should do.",
              },
              {
                title: "Connect the important steps.",
                text: "Design around how information moves through a workflow, so the relationship between one action and the next stays visible.",
              },
              {
                title: "Be precise about the promise.",
                text: "Distinguish available capabilities, private previews, and planned work. Give people the context they need to make a considered decision.",
              },
            ].map(({ title, text }) => (
              <article key={title}>
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell section-pad">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Our product focus</Eyebrow>
            <h2 className="section-title mt-5">
              Three areas. A shared approach.
            </h2>
          </div>
          <ButtonLink href="/contact" variant="secondary">
            Find the right fit
          </ButtonLink>
        </div>
        <div className="space-y-5">
          {areas.map(({ number, title, name, text, href, color, label }) => (
            <article
              key={number}
              className={`grid gap-6 rounded-2xl border border-line p-7 md:grid-cols-[0.15fr_0.85fr_1fr] md:gap-10 md:p-10 ${color}`}
            >
              <span className="font-mono text-xs text-body">{number}</span>
              <div>
                <p className="text-xs font-medium text-body">{label}</p>
                <h3 className="mt-4 max-w-sm text-2xl font-medium leading-snug tracking-tight text-ink">
                  {title}
                </h3>
              </div>
              <div>
                <p className="text-sm leading-7 text-body">{text}</p>
                <a
                  href={href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
                >
                  Explore {name} <MoveUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FinalCTA
        eyebrow="Good software starts with a conversation"
        title="Let’s understand the work."
        description="Tell us about your organization, the product you’re exploring, or the workflow you want to improve."
      />
    </>
  );
}
