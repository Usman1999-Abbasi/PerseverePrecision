import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileText,
  FolderHeart,
  HeartPulse,
  LockKeyhole,
  MessageSquare,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  Wallet,
} from "lucide-react";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { CpmsDashboard } from "@/components/product-visuals";

export const metadata: Metadata = {
  title: "CPMS — Comprehensive Practice Management System",
  description:
    "From referral to reimbursement, in one platform. Explore CPMS, Persevere Precision’s practice management system in private preview, with eight implemented modules.",
  alternates: { canonical: "https://persevereprecision.com/products/cpms" },
  openGraph: {
    title:
      "CPMS — Comprehensive Practice Management System | Persevere Precision",
    description:
      "From referral to reimbursement, in one platform. Explore CPMS, Persevere Precision’s practice management system in private preview, with eight implemented modules.",
    url: "https://persevereprecision.com/products/cpms",
  },
};

const modules = [
  {
    number: "01",
    title: "Referral & intake",
    icon: ClipboardList,
    summary: "Give every referral a visible path into care.",
    features: [
      "Visual referral pipeline and intake reporting",
      "Benefits tracking and authorization checklists",
      "Digital intake forms",
    ],
  },
  {
    number: "02",
    title: "Scheduling",
    icon: CalendarDays,
    summary: "Connect appointment planning with practice readiness.",
    features: [
      "Calendar and list views with provider availability",
      "Public self-booking and appointment reminders",
      "Eligibility checks and telehealth",
    ],
  },
  {
    number: "03",
    title: "Clinical documentation",
    icon: FileText,
    summary: "Keep the care record moving from draft to sign-off.",
    features: [
      "SOAP and specialty note templates",
      "Draft, sign, and amend workflows with PDF export",
      "Outcome scales and patient documents",
      "AI-assisted SOAP drafts from typed session details",
    ],
  },
  {
    number: "04",
    title: "Billing & revenue cycle",
    icon: Wallet,
    summary: "Follow a claim through payment and the work in between.",
    features: [
      "Guided claims, CMS-1500 output, and electronic claims",
      "ERA imports and payment posting",
      "Eligibility checks, prior authorizations, and secondary insurance",
      "Denial workflows and AR aging",
      "Statements, payment plans, and saved billing codes",
    ],
  },
  {
    number: "05",
    title: "Staff & session tracking",
    icon: Clock3,
    summary: "Connect the session with the people delivering care.",
    features: [
      "Clinician assignments",
      "Session clock-in and clock-out",
      "Session logs and supervisor approvals",
    ],
  },
  {
    number: "06",
    title: "Payroll",
    icon: ChartNoAxesCombined,
    summary: "Bring staff time and compensation into the same workspace.",
    features: [
      "Hourly, salaried, per-session, and percentage-of-billing pay",
      "Federal tax and FICA calculation",
      "Timesheets, PTO, and deductions",
      "Pay periods and pay stubs",
    ],
  },
  {
    number: "07",
    title: "Credentialing",
    icon: FileCheck2,
    summary: "Keep provider readiness visible alongside practice work.",
    features: [
      "License expiry alerts and payer enrollments",
      "Contracts and verification",
      "Sanctions screening and provider access",
    ],
  },
  {
    number: "08",
    title: "Patient portal",
    icon: FolderHeart,
    summary: "Give patients and families a place in the workflow.",
    features: [
      "Appointments and insurance information",
      "Statements and balances",
      "Profile management",
      "Messaging with assigned care teams",
    ],
  },
];

const referralSteps = [
  "Referral",
  "Benefits verification",
  "Intake",
  "Assessment",
  "Authorization",
  "Scheduling",
  "Care & documentation",
  "Claim",
  "Payment",
];

const safeguards = [
  {
    title: "Mandatory two-factor authentication",
    detail: "For staff, providers, and administrators.",
  },
  {
    title: "Encryption of sensitive stored data",
    detail: "Including chat conversations.",
  },
  {
    title: "Role-based permissions",
    detail: "Access organized around responsibilities.",
  },
  {
    title: "Separation of practice data",
    detail: "Practice information kept distinct.",
  },
  { title: "Audit logs", detail: "Records of activity within the platform." },
  {
    title: "Automatic session timeout",
    detail: "Inactive sessions end automatically.",
  },
  {
    title: "Compliance administration tools",
    detail: "Tools to support practice administration.",
  },
  {
    title: "Validated uploads & web protections",
    detail: "Upload validation and standard web protections.",
  },
];

export default function CpmsPage() {
  return (
    <>
      <section className="container-shell pb-14 pt-16 md:pb-20 md:pt-24">
        <div className="flex flex-wrap items-center gap-4">
          <Eyebrow>
            CPMS{" "}
            <span aria-hidden className="mx-2 text-muted">
              /
            </span>{" "}
            Practice management
          </Eyebrow>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ccdcca] bg-[#eef4ec] px-3 py-1 text-[11px] font-medium text-[#3d6246]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#54805c]" /> Private
            preview
          </span>
        </div>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <h1 className="page-title">
            From referral
            <br />
            to reimbursement.
            <br />
            <span className="text-[#50715a]">In one platform.</span>
          </h1>
          <div className="pb-2">
            <p className="lead">
              Bring intake, scheduling, clinical documentation, billing,
              credentialing, and payroll into one connected workspace.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact?interest=cpms">
                Request a CPMS demo
              </ButtonLink>
            </div>
            <p className="mt-4 text-xs leading-6 text-muted">
              Comprehensive Practice Management System.
              <br />
              In development. Not yet a publicly launched service.
            </p>
          </div>
        </div>
        <div className="mt-12 rounded-[24px] border border-[#dbe3d6] bg-[#edf2e9] p-3 sm:p-6 md:mt-16 md:p-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-2 text-[11px] font-medium text-[#52634c]">
            <span>A CLEARER PICTURE OF YOUR PRACTICE</span>
            <span>Illustrative dashboard · sample data</span>
          </div>
          <CpmsDashboard />
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <span>
            Eight implemented modules. One connected practice workspace.
          </span>
          <a
            href="#modules"
            className="inline-flex items-center gap-2 font-medium text-ink hover:text-brand"
          >
            Explore the capabilities <ArrowDown size={14} />
          </a>
        </div>
      </section>

      <section className="border-y border-line bg-white py-14 md:py-16">
        <div className="container-shell grid gap-8 md:grid-cols-[0.65fr_1.35fr] md:gap-16">
          <div>
            <Eyebrow>Who it’s built for</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-ink">
              Outpatient care.
              <br />
              Many moving parts.
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-muted">
              Designed for small and mid-sized outpatient practices that bill
              insurance, and billing companies managing multiple practices.
            </p>
            <ul
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Practice types"
            >
              {[
                "Primary care",
                "Specialty clinics",
                "ABA therapy",
                "Mental & behavioral health",
                "Billing companies",
              ].map((type) => (
                <li
                  key={type}
                  className="rounded-full border border-line bg-paper px-4 py-2 text-xs font-medium text-ink"
                >
                  {type}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="workflow" className="container-shell section-pad">
        <SectionHeading
          eyebrow="Follow the work"
          title="A connected path through care."
        >
          A referral becomes an appointment. Care becomes documentation.
          Documentation supports a claim. CPMS keeps that sequence in view.
        </SectionHeading>
        <ol
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3"
          aria-label="Referral-to-payment workflow"
        >
          {referralSteps.map((step, index) => (
            <li
              key={step}
              className="flex min-h-28 items-center gap-4 bg-white px-6 py-6 md:min-h-32 md:px-8"
            >
              <span className="font-mono text-xs text-[#62705b]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-sm font-semibold text-ink">
                {step}
              </span>
              {index < 8 ? (
                <ArrowRight
                  className="shrink-0 text-[#62705b]"
                  size={17}
                  aria-hidden
                />
              ) : (
                <Check size={19} className="text-[#50715a]" aria-hidden />
              )}
            </li>
          ))}
        </ol>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#d9e2d5] bg-[#f0f4ec] p-6">
            <div className="mb-4 flex items-center gap-3 text-[#46654b]">
              <Clock3 size={19} />
              <h3 className="text-sm font-semibold">
                Care records also support payroll
              </h3>
            </div>
            <p className="text-sm leading-7 text-muted">
              Session records <span aria-hidden>→</span> supervisor approvals{" "}
              <span aria-hidden>→</span> payroll workflows.
            </p>
          </div>
          <div className="rounded-xl border border-[#dce4ed] bg-[#edf3fa] p-6">
            <div className="mb-4 flex items-center gap-3 text-brand">
              <FileCheck2 size={19} />
              <h3 className="text-sm font-semibold">
                Credentials support billing readiness
              </h3>
            </div>
            <p className="text-sm leading-7 text-muted">
              Provider credentials <span aria-hidden>→</span> license and payer
              enrollment tracking <span aria-hidden>→</span> billing readiness.
            </p>
          </div>
        </div>
      </section>

      <section
        id="modules"
        className="border-y border-line bg-white section-pad"
      >
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
            <div>
              <Eyebrow>Implemented capabilities</Eyebrow>
              <h2 className="section-title mt-5">
                Eight modules.
                <br />
                Built to work together.
              </h2>
            </div>
            <p className="text-base leading-8 text-muted">
              Open a module to explore its capabilities. These features are
              implemented in CPMS; the platform remains in private preview.
            </p>
          </div>
          <div className="mt-12 grid items-start gap-x-10 md:grid-cols-2 lg:gap-x-16">
            {modules.map(({ number, title, icon: Icon, summary, features }) => (
              <details
                key={number}
                className="group border-t border-line last:border-b md:[&:nth-last-child(2)]:border-b"
              >
                <summary className="flex cursor-pointer list-none items-start gap-4 py-7 [&::-webkit-details-marker]:hidden">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f0f4ed] text-[#50715a]">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="flex-1">
                    <span className="mb-1 block font-mono text-[10px] text-[#62705b]">
                      MODULE {number}
                    </span>
                    <span className="block text-lg font-semibold tracking-tight text-ink">
                      {title}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-muted">
                      {summary}
                    </span>
                  </span>
                  <ChevronDown
                    className="mt-3 shrink-0 text-muted transition-transform group-open:rotate-180"
                    size={18}
                    aria-hidden
                  />
                </summary>
                <ul className="space-y-3 pb-8 pl-14 pr-5">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm leading-7 text-muted"
                    >
                      <Check
                        size={15}
                        className="mt-1.5 shrink-0 text-[#50715a]"
                        aria-hidden
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="mt-8 max-w-3xl rounded-xl border border-[#e7ded0] bg-[#faf6ef] px-5 py-4 text-xs leading-6 text-[#72604b]">
            Electronic claims, eligibility checks, SMS reminders, telehealth,
            and AI functions depend on partner services being enabled for each
            practice. Availability depends on that practice’s configuration.
          </p>
        </div>
      </section>

      <section className="container-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <Eyebrow>For the whole practice</Eyebrow>
            <h2 className="section-title mt-5">
              Different roles.
              <br />
              Shared context.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted">
              Practice work crosses roles. CPMS brings the relevant parts of
              that work into a connected platform, with role-based permissions.
            </p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {[
              [
                "Practice owners",
                "See operational reporting, revenue cycle work, and staff workflows within one practice platform.",
              ],
              [
                "Billers",
                "Work across guided claims, payment posting, denials, and AR aging.",
              ],
              [
                "Intake coordinators",
                "Track referrals, benefits, intake forms, and authorization checklists.",
              ],
              [
                "Clinicians",
                "Manage care documentation, session records, and assigned patients.",
              ],
              [
                "Credentialing staff",
                "Keep licenses, payer enrollments, contracts, and verification in view.",
              ],
              [
                "HR & payroll teams",
                "Bring timesheets, session approvals, pay periods, and pay stubs into the workflow.",
              ],
              [
                "Patients & families",
                "Access appointment and account information through the patient portal, with messaging to assigned care teams.",
              ],
            ].map(([role, benefit]) => (
              <div key={role} className="border-t border-line py-6">
                <dt className="text-sm font-semibold text-ink">{role}</dt>
                <dd className="mt-3 text-sm leading-7 text-muted">{benefit}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-line bg-[#f0f3ee] py-16 md:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Beyond the modules</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              A workspace for
              <br />
              the work between.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              The platform also supports the communication, reporting, and data
              movement that connect everyday practice operations.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {[
              {
                icon: MessageSquare,
                title: "Keep the team connected",
                text: "Team chat, tasks, and notifications.",
              },
              {
                icon: ChartNoAxesCombined,
                title: "Work with your information",
                text: "Reporting, CSV exports, and spreadsheet imports.",
              },
              {
                icon: UsersRound,
                title: "Manage practice settings",
                text: "Multiple locations and light or dark product themes.",
              },
              {
                icon: HeartPulse,
                title: "Extend the platform",
                text: "A FHIR R4 API for healthcare data workflows.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon
                  size={21}
                  strokeWidth={1.6}
                  className="mb-4 text-[#50715a]"
                />
                <h3 className="text-sm font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai" className="container-shell section-pad">
        <SectionHeading
          eyebrow="Assistance, with review built into the work"
          title="AI that supports the next decision."
        >
          CPMS includes AI assistance for documentation and billing. Clinicians
          and billers review generated drafts and suggested corrections.
        </SectionHeading>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#d8e2d4] bg-[#f0f4ed] p-7 md:p-9">
            <span className="inline-flex rounded-full border border-[#cad9c4] bg-white px-3 py-1 text-[11px] font-semibold text-[#46654b]">
              Implemented
            </span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
              Help with the work in front of you.
            </h3>
            <ul className="mt-6 divide-y divide-[#d8e2d4]">
              {[
                [
                  "Typed-text SOAP drafting",
                  "Turn typed session details into a draft for clinician review.",
                ],
                [
                  "Denial-risk checks",
                  "Surface possible denial risks for billing review.",
                ],
                [
                  "Suggested denial corrections",
                  "Offer suggested corrections for a biller to assess.",
                ],
              ].map(([title, text]) => (
                <li key={title} className="py-5 first:pt-0">
                  <h4 className="text-sm font-semibold text-ink">{title}</h4>
                  <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-6 text-muted">
              AI functions require partner services to be enabled for the
              practice. Outputs support professional review.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-7 md:p-9">
            <span className="inline-flex rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-semibold text-muted">
              Planned
            </span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
              Extend what’s already there.
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted">
              These roadmap items build on existing capabilities. They are
              planned work, with no announced launch dates.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                "Voice-to-note",
                "Conversational voice assistance for documentation",
                "Expanded patient portal capabilities",
                "Expanded individual provider workspaces",
                "Smarter self-scheduling",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-7 text-ink"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a7b0a2]"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="safeguards"
        className="bg-[#222d27] py-20 text-white md:py-24"
      >
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
            <div>
              <Eyebrow className="text-[#b4c7b8]">
                <ShieldCheck size={16} /> CPMS safeguards
              </Eyebrow>
              <h2 className="section-title mt-5 text-white">
                Built with HIPAA
                <br />
                safeguards in mind.
              </h2>
            </div>
            <p className="text-sm leading-7 text-[#c3cfc5]">
              CPMS includes the safeguards below to support responsible handling
              of practice information. This describes the platform’s safeguards;
              it is not a claim of HIPAA certification or independently verified
              compliance.
            </p>
          </div>
          <div className="mt-12 grid gap-x-8 border-t border-white/20 sm:grid-cols-2 lg:gap-x-16">
            {safeguards.map(({ title, detail }) => (
              <div
                key={title}
                className="flex gap-4 border-b border-white/15 py-6"
              >
                <LockKeyhole
                  size={17}
                  className="mt-1 shrink-0 text-[#9bb4a0]"
                  strokeWidth={1.6}
                />
                <div>
                  <h3 className="text-sm font-medium text-white">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#bac8be]">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-start gap-3 text-xs leading-6 text-[#bac8be]">
            <Stethoscope className="mt-0.5 shrink-0" size={16} />
            <p>
              Clinical and billing judgment remains with the people responsible
              for care and reimbursement. Clinicians and billers review
              AI-generated drafts and suggested corrections.
            </p>
          </div>
        </div>
      </section>

      <section className="container-shell section-pad">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">
            See how the pieces connect
          </Eyebrow>
          <h2 className="section-title mt-5">
            Bring your practice workflow.
            <br />
            We’ll walk through CPMS.
          </h2>
          <p className="mt-6 text-base leading-8 text-muted">
            Tell us about your practice type, provider count, and the work you
            want to connect. Request a demonstration of the platform in private
            preview.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/contact?interest=cpms">
              Request a CPMS demo
            </ButtonLink>
          </div>
          <p className="mt-5 text-xs text-muted">
            Private preview · Not a publicly launched service
          </p>
        </div>
      </section>
    </>
  );
}
