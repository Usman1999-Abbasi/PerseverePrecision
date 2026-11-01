import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Braces,
  CalendarDays,
  Check,
  CheckCheck,
  ClipboardList,
  Code2,
  FileCheck2,
  Layers3,
  Link2,
  LockKeyhole,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";
import { ButtonLink, Eyebrow, SectionHeading, FinalCTA } from "@/components/ui";
import {
  HeroVisual,
  CpmsDashboard,
  WorkforcePreview,
  AutomationPreview,
} from "@/components/product-visuals";
import {
  CountUp,
  HeroHeadline,
  ProductDemo,
  Reveal,
  WordRotator,
  WorkflowComparison,
} from "@/components/interactive";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container-shell">
          <div className="hero-layout">
            <div className="hero-copy">
              <Eyebrow>PURPOSEFUL TECHNOLOGY. REAL-WORLD WORK.</Eyebrow>
              <HeroHeadline />
              <p className="hero-description">
                We build platforms that bring people, practice operations, and
                intelligent automation together. Thoughtfully engineered. Made
                to move work forward.
              </p>
              <div className="hero-actions">
                <ButtonLink href="#products">Explore our products</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Talk to our team
                </ButtonLink>
              </div>
              <WordRotator />
            </div>
            <HeroVisual />
          </div>
          <div className="hero-foundation">
            <p>BUILT AROUND THE WAY WORK REALLY HAPPENS.</p>
            <div>
              <span>
                <UsersRound />
                Workforce management
              </span>
              <span>
                <Activity />
                Practice operations
              </span>
              <span>
                <Sparkles />
                AI & automation
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="portfolio section-pad" id="products">
        <div className="container-shell">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="THE PERSEVERE PORTFOLIO"
              title="Different challenges.\nThe same attention to detail."
            />
            <p>
              Focused products for complex operations. A thoughtful approach to
              connecting the pieces.
            </p>
          </div>
          <Reveal className="product-row">
            <div className="product-description">
              <span className="product-number">
                01 / WORKFORCE
                <span className="status-label">
                  <i />
                  Enterprise platform
                </span>
              </span>
              <h3>
                Good work starts
                <br />
                with your people.
              </h3>
              <p>
                Bring workplace operations, employee lifecycles, and performance
                into a full-stack HR management platform — across web, API, and
                mobile.
              </p>
              <Link href="/products/hrms" className="text-action">
                Discover Enterprise HRMS
                <ArrowUpRight size={15} />
              </Link>
              <a
                href="https://perseverehcm.com/"
                className="text-action ml-5"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore HRMS
                <ArrowUpRight size={15} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <div className="product-surface blue-surface">
              <WorkforcePreview />
            </div>
          </Reveal>
          <Reveal className="product-row reverse">
            <div className="product-description">
              <span className="product-number">
                02 / HEALTHCARE
                <span className="status-label">
                  <i />
                  Private preview
                </span>
              </span>
              <h3>
                From referral
                <br />
                to reimbursement.
              </h3>
              <p>
                Meet CPMS. Bring intake, scheduling, clinical documentation,
                billing, credentialing, and payroll into one connected practice
                workspace.
              </p>
              <Link href="/products/cpms" className="text-action">
                Explore CPMS
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/contact?interest=cpms" className="text-action ml-5">
                Request a CPMS demo
                <ArrowUpRight size={15} />
              </Link>
              <p className="!mt-3 !text-[13px]">
                In development · Not yet publicly launched
              </p>
            </div>
            <div className="product-surface">
              <CpmsDashboard compact />
            </div>
          </Reveal>
          <Reveal className="product-row">
            <div className="product-description">
              <span className="product-number">
                03 / AI & AUTOMATION
                <span className="status-label">
                  <i />
                  Custom solutions
                </span>
              </span>
              <h3>
                Less routine.
                <br />
                More room to think.
              </h3>
              <p>
                Explore conversational agents, calling workflows, and practical
                automations. Start with a specific task. Keep a person in the
                loop where it matters.
              </p>
              <Link href="/solutions/ai-agents" className="text-action">
                Discover AI solutions
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/contact?interest=ai" className="text-action ml-5">
                Discuss an AI workflow
                <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="product-surface coral-surface">
              <AutomationPreview />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-pad border-y border-line bg-[#f2f4ed]">
        <div className="container-shell">
          <div className="section-header-row mb-10">
            <SectionHeading
              eyebrow="FROM HANDOFFS TO FLOW"
              title="The work should move.\nThe context should come with it."
            />
            <p>
              Follow a simple outpatient example to see what changes when the
              steps connect.
            </p>
          </div>
          <WorkflowComparison />
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <div className="section-header-row mb-10">
            <SectionHeading
              eyebrow="A LITTLE LESS TELL. A LITTLE MORE TRY."
              title="See the next step.\nThen take it."
            />
            <p>
              Explore an illustrative workflow. No account required. Nothing
              real gets created.
            </p>
          </div>
          <ProductDemo />
        </div>
      </section>
      <section className="section-pad border-t border-line">
        <div className="container-shell">
          <SectionHeading
            eyebrow="DESIGNED AROUND THE DETAILS"
            title="The small things make\nthe whole thing work."
          />
          <div className="bento">
            <Reveal className="bento-tile">
              <Workflow className="bento-icon" size={25} strokeWidth={1.5} />
              <h3>
                Connect the steps.
                <br />
                Keep the context.
              </h3>
              <p>
                CPMS connects the referral, the visit, and the claim so the next
                task has a place to begin.
              </p>
              <div className="bento-workflow">
                <div>
                  <ClipboardList size={14} />
                  Referral
                </div>
                <span>
                  <ArrowDown size={12} />
                </span>
                <div>
                  <CalendarDays size={14} />
                  Care & documentation
                </div>
                <span>
                  <ArrowDown size={12} />
                </span>
                <div className="bento-end">
                  <FileCheck2 size={14} />
                  Claim review
                  <Check size={10} />
                </div>
              </div>
              <span className="bento-label">CPMS / CONNECTED OPERATIONS</span>
            </Reveal>
            <Reveal className="bento-tile" delay={0.08}>
              <div>
                <Layers3 size={24} className="text-brand" strokeWidth={1.5} />
                <h3>
                  A platform.
                  <br />
                  More than one surface.
                </h3>
                <p>
                  Enterprise HRMS brings web, backend API, and mobile
                  applications to workforce management.
                </p>
              </div>
              <div className="mini-surfaces" aria-hidden="true">
                <div className="mini-browser">
                  <div className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div>
                    <aside />
                    <article>
                      <i />
                      <i />
                      <i />
                      <i />
                    </article>
                  </div>
                </div>
                <div className="mini-phone">
                  <i />
                  <div>
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal className="bento-tile" delay={0.12}>
              <UsersRound size={23} className="text-green" strokeWidth={1.5} />
              <h3>
                People stay
                <br />
                in the loop.
              </h3>
              <p>
                Clinicians and billers review CPMS AI drafts and suggested
                corrections.
              </p>
              <div className="approval-mini">
                <FileCheck2 size={15} />
                AI draft
                <ArrowRight size={12} />
                <CheckCheck size={15} />
                Human review
              </div>
            </Reveal>
            <Reveal className="bento-tile" delay={0.17}>
              <MessageSquare
                size={23}
                className="text-coral"
                strokeWidth={1.5}
              />
              <h3>
                A thoughtful
                <br />
                handoff.
              </h3>
              <p>
                Explore AI workflows that gather context and escalate
                conversations to people when needed.
              </p>
              <span className="bento-label">AI / CUSTOM SOLUTIONS</span>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section-pad bg-[#f3f5ee] border-y border-line">
        <div className="container-shell">
          <SectionHeading
            eyebrow="LESS FRAGMENTED. MORE CONNECTED."
            title="A clearer way through\nthe everyday."
          />
          <div className="overflow-x-auto">
            <table className="workflow-table">
              <caption className="sr-only">
                Illustrative comparison of disconnected tools and connected
                workflows
              </caption>
              <thead>
                <tr>
                  <th scope="col">The everyday work</th>
                  <th scope="col">Disconnected tools</th>
                  <th scope="col">Connected workflows</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Information",
                    "Details can be spread across inboxes and files.",
                    "Related information stays with the workflow.",
                  ],
                  [
                    "Handoffs",
                    "The next person may need to ask for context.",
                    "The next step can build on the existing record.",
                  ],
                  [
                    "Oversight",
                    "Understanding progress can mean checking several tools.",
                    "Shared workflow views make the current stage visible.",
                  ],
                  [
                    "Review",
                    "Decisions and supporting material can be separated.",
                    "Relevant context can support a person’s review.",
                  ],
                ].map(([title, before, after]) => (
                  <tr key={title}>
                    <td>{title}</td>
                    <td>{before}</td>
                    <td>
                      <span>
                        <Check size={14} />
                        {after}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-[13px] leading-6 text-muted">
            An illustrative comparison of working patterns. Capabilities vary by
            product and configuration.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell engineering-grid">
          <div>
            <SectionHeading
              eyebrow="CONSIDERED AT EVERY LAYER"
              title="Care in the interface.\nRigor underneath."
            >
              Practical software takes more than a list of features. It takes
              attention to how the pieces fit, and how people use them.
            </SectionHeading>
            <Link href="/about" className="text-action">
              Our approach to building
              <ArrowUpRight size={15} />
            </Link>
            <div className="flex gap-10 mt-12">
              <CountUp value={3} label="focused product areas" />
              <CountUp value={8} label="implemented CPMS modules" />
            </div>
          </div>
          <div className="engineering-principles">
            {[
              [
                "01",
                "Start with the real workflow",
                "Understand the people, the information, and the point where a handoff becomes difficult.",
              ],
              [
                "02",
                "Make the next step clear",
                "Build useful views, understandable states, and deliberate moments for human review.",
              ],
              [
                "03",
                "Treat access as part of the product",
                "CPMS includes role-based permissions, mandatory staff two-factor authentication, and audit logs.",
              ],
              [
                "04",
                "Be clear about what’s ready",
                "Distinguish implemented capabilities, private previews, custom exploration, and planned work.",
              ],
            ].map(([n, title, desc]) => (
              <div key={n}>
                <span>{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
            <p className="mt-5 text-[13px] leading-6 text-muted">
              CPMS is built with HIPAA safeguards in mind. This is not a claim
              of HIPAA certification or independently verified compliance.
            </p>
          </div>
        </div>
      </section>
      <section className="section-pad border-t border-line bg-[#eef2e7]">
        <div className="container-shell company-intro">
          <div>
            <Eyebrow>THE COMPANY BEHIND THE WORK</Eyebrow>
            <h2 className="section-title">
              Persevere, thoughtfully.
              <br />
              Build with precision.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-8 text-muted">
              We’re a software company focused on the operational work that
              deserves better tools: managing a workforce, running a practice,
              and connecting repetitive business processes.
            </p>
            <Link className="text-action mt-7" href="/about">
              Meet Persevere Precision
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="company-note">
            <p>
              Clarity for the people doing the work.
              <br />
              Connection between the moving parts.
              <br />
              Care in every detail.
            </p>
            <p className="!mt-6 !text-[13px] !tracking-[1.4px] !font-semibold">
              TECHNOLOGY. INNOVATION. PRECISION.
            </p>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
