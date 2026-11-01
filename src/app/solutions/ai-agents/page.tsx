import type { Metadata } from "next";
import {
  ArrowDown,
  Bot,
  CalendarClock,
  Headphones,
  ListFilter,
  MessagesSquare,
  Network,
  PhoneCall,
  UserRoundCheck,
} from "lucide-react";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { AutomationPreview } from "@/components/product-visuals";

export const metadata: Metadata = {
  title: "AI Agents & Automation — Custom solutions",
  description:
    "Explore custom conversational agents, calling workflows, and business automation with Persevere Precision. Start with a practical workflow and a clear human handoff.",
  alternates: {
    canonical: "https://persevereprecision.com/solutions/ai-agents",
  },
  openGraph: {
    title: "AI Agents & Automation — Custom solutions | Persevere Precision",
    description:
      "Explore custom conversational agents, calling workflows, and business automation with Persevere Precision. Start with a practical workflow and a clear human handoff.",
    url: "https://persevereprecision.com/solutions/ai-agents",
  },
};

const useCases = [
  {
    icon: MessagesSquare,
    title: "Routine inbound inquiries",
    description:
      "Explore an agent that helps answer common questions and directs people toward the right next step.",
  },
  {
    icon: CalendarClock,
    title: "Appointments & callbacks",
    description:
      "Consider workflows for coordinating appointment requests, collecting preferences, and arranging callbacks.",
  },
  {
    icon: ListFilter,
    title: "Lead qualification & routing",
    description:
      "Explore how a conversation could collect relevant details and route an inquiry to the appropriate person.",
  },
  {
    icon: PhoneCall,
    title: "Follow-up workflows",
    description:
      "Map out calling and conversational workflows for follow-ups that would otherwise need repeated manual attention.",
  },
  {
    icon: Network,
    title: "Repetitive business tasks",
    description:
      "Identify opportunities to connect recurring tasks across your business systems, subject to their available interfaces.",
  },
  {
    icon: UserRoundCheck,
    title: "Clear human handoffs",
    description:
      "Define when a conversation should reach a person, what context to carry forward, and who takes the next step.",
  },
];

export default function AiAgentsPage() {
  return (
    <>
      <section className="container-shell pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <Eyebrow>AI agents & automation / Custom solutions</Eyebrow>
            <h1 className="page-title mt-7">
              Less routine.
              <br />
              More forward.
            </h1>
            <p className="lead mt-7 max-w-xl">
              AI agents and automation, shaped around a specific job. Explore
              conversational agents, calling workflows, and practical ways to
              connect repetitive work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact?interest=ai">
                Discuss an AI workflow
              </ButtonLink>
            </div>
            <p className="mt-5 max-w-md text-xs leading-6 text-muted">
              Custom solutions are scoped through a conversation. The examples
              below describe possible use cases, rather than a ready-to-use
              public service.
            </p>
            <a
              href="#possibilities"
              className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
            >
              Start with the work <ArrowDown size={15} />
            </a>
          </div>
          <div className="rounded-[28px] border border-[#e9ddcc] bg-[#f8f1e7] p-5 sm:p-8">
            <div className="mb-6 flex items-center justify-between text-[13px] font-semibold tracking-[0.08em] text-[#84572d]">
              <span>AN EXAMPLE, NOT A BLACK BOX</span>
              <Bot size={18} />
            </div>
            <AutomationPreview />
            <p className="mt-5 text-center text-[13px] text-muted">
              Illustrative workflow · custom configuration required
            </p>
          </div>
        </div>
      </section>

      <section
        id="possibilities"
        className="border-y border-line bg-white section-pad"
      >
        <div className="container-shell">
          <SectionHeading
            eyebrow="Possible applications"
            title="Useful starts with specific."
          >
            A good automation opportunity has a clear task, useful context, and
            an obvious next step. These are a few places to begin the
            conversation.
          </SectionHeading>
          <div className="mt-12 grid gap-x-12 md:grid-cols-2 lg:gap-x-20">
            {useCases.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="flex gap-5 border-t border-line py-8"
              >
                <Icon
                  size={22}
                  className="mt-1 shrink-0 text-[#926128]"
                  strokeWidth={1.6}
                />
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Eyebrow>A practical starting point</Eyebrow>
            <h2 className="section-title mt-5">
              One inquiry.
              <br />A considered path.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted">
              Imagine a callback request. The useful part is the flow around the
              conversation: what gets captured, where it goes, and when a person
              takes over.
            </p>
            <p className="mt-5 text-xs leading-6 text-muted">
              Illustrative scenario. Availability and system connections are
              established during scoping.
            </p>
          </div>
          <ol className="relative space-y-0">
            {[
              {
                title: "An inquiry comes in",
                text: "The person asks a routine question or requests a callback.",
                icon: Headphones,
              },
              {
                title: "Relevant context is collected",
                text: "The proposed workflow asks for the details needed to move the inquiry forward.",
                icon: MessagesSquare,
              },
              {
                title: "The next step is routed",
                text: "An appropriate response, callback, or handoff follows the rules defined for the workflow.",
                icon: Network,
              },
              {
                title: "A person handles the exception",
                text: "Requests that need judgment or a conversation move to the responsible team.",
                icon: UserRoundCheck,
              },
            ].map(({ title, text, icon: Icon }, index) => (
              <li key={title} className="relative flex gap-6 pb-9 last:pb-0">
                <div className="relative">
                  <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e3d5bf] bg-[#f8f1e7] text-[#8f612f]">
                    <Icon size={19} strokeWidth={1.6} />
                  </span>
                  {index < 3 && (
                    <span
                      aria-hidden
                      className="absolute left-[21px] top-11 h-[calc(100%+36px)] w-px bg-line"
                    />
                  )}
                </div>
                <div className="pt-2">
                  <h3 className="text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#222a31] py-20 text-white md:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <Eyebrow className="text-[#b4c4d0]">
              How we approach the work
            </Eyebrow>
            <h2 className="section-title mt-5 text-white">
              Start small. Define the handoff. Build with intent.
            </h2>
          </div>
          <div className="mt-12 grid gap-8 border-t border-white/20 pt-8 md:grid-cols-3 md:gap-12">
            {[
              [
                "01",
                "Understand the job",
                "Begin with one recurring task, the information it needs, and what a useful result looks like.",
              ],
              [
                "02",
                "Set the boundaries",
                "Define the scope, the business rules, and the points where a person should review or take over.",
              ],
              [
                "03",
                "Review the workflow",
                "Assess the proposed flow together before deciding which systems and capabilities belong in the solution.",
              ],
            ].map(([number, title, text]) => (
              <div key={number}>
                <span className="font-mono text-xs text-[#a9c2d8]">
                  {number}
                </span>
                <h3 className="mt-5 text-lg font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#c1cbd3]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell section-pad text-center">
        <Eyebrow className="justify-center">Tell us what repeats</Eyebrow>
        <h2 className="section-title mx-auto mt-5 max-w-2xl">
          What would you like
          <br className="hidden sm:block" /> to take off your team’s plate?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted">
          Bring a specific workflow, a recurring question, or a process that
          crosses too many systems. We’ll start there.
        </p>
        <ButtonLink href="/contact?interest=ai" className="mt-8">
          Discuss an AI workflow
        </ButtonLink>
      </section>
    </>
  );
}
