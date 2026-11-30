import type { Metadata } from "next";
import {
  ArrowDown,
  ChartNoAxesCombined,
  CodeXml,
  Monitor,
  Smartphone,
  UsersRound,
  Workflow,
} from "lucide-react";
import { ButtonLink, Eyebrow, FinalCTA, SectionHeading } from "@/components/ui";
import { WorkforcePreview } from "@/components/product-visuals";

export const metadata: Metadata = {
  title: "Persevere HCM  Human Capital Management",
  description:
    "Persevere HCM brings employee records, onboarding, attendance, leave, payroll workflows, talent, and workforce insight into one connected people platform. A product by Persevere Precision.",
  alternates: { canonical: "https://persevereprecision.com/products/hrms" },
  openGraph: {
    title: "Persevere HCM  Human Capital Management | Persevere Precision",
    description:
      "Persevere HCM brings employee records, onboarding, attendance, leave, payroll workflows, talent, and workforce insight into one connected people platform.",
    url: "https://persevereprecision.com/products/hrms",
  },
};

const focusAreas = [
  {
    number: "01",
    icon: Workflow,
    title: "Workplace operations",
    description:
      "Bring the work of managing people into a dedicated workforce platform. Give everyday operations a clearer place to happen.",
  },
  {
    number: "02",
    icon: UsersRound,
    title: "Employee lifecycles",
    description:
      "Keep the employee journey in view, with a platform designed around the people and processes that make an organization work.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Performance",
    description:
      "Make performance part of the workforce picture. Connect the management of your people with the work they do.",
  },
];

export default function HrmsPage() {
  return (
    <>
      <section className="container-shell pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Eyebrow>
              Persevere HCM{" "}
              <span aria-hidden className="mx-2 text-muted">
                /
              </span>{" "}
              Human Capital Management
            </Eyebrow>
            <h1 className="page-title mt-7">
              Manage your people
              <br />
              from one connected platform.
            </h1>
            <p className="lead mt-7 max-w-xl">
              Persevere HCM brings employee records, onboarding, attendance,
              leave, payroll workflows, talent, and workforce insight into one
              organized workspace. Built across web, API, and mobile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="https://perseverehcm.com/" external>
                Explore Persevere HCM
              </ButtonLink>
              <ButtonLink href="/contact?interest=hrms" variant="secondary">
                Talk to our team
              </ButtonLink>
            </div>
            <a
              href="#workforce"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              See how the platform connects <ArrowDown size={15} />
            </a>
          </div>
          <div className="rounded-[28px] border border-line bg-blue-soft p-5 sm:p-8 lg:-mr-4">
            <div className="mb-6 flex items-center justify-between text-xs font-medium text-body">
              <span>PEOPLE. OPERATIONS. PERFORMANCE.</span>
              <span className="h-2 w-2 rounded-full bg-brand" />
            </div>
            <WorkforcePreview />
            <p className="mt-5 text-center text-[13px] text-body">
              Conceptual preview of Persevere HCM · Illustrative sample data
            </p>
          </div>
        </div>
      </section>

      <section
        id="workforce"
        className="border-y border-line bg-white section-pad"
      >
        <div className="container-shell">
          <SectionHeading
            eyebrow="Built around the employee journey"
            title="People operations, with a clearer picture."
          >
            The platform focuses on three connected parts of workforce
            management.
          </SectionHeading>
          <div className="mt-12 grid gap-0 border-t border-line md:grid-cols-3">
            {focusAreas.map(({ number, icon: Icon, title, description }) => (
              <article
                key={number}
                className="border-b border-line py-8 first:pl-0 md:border-b-0 md:border-r md:px-8 md:last:border-r-0"
              >
                <div className="mb-10 flex items-center justify-between">
                  <Icon className="text-brand" size={26} strokeWidth={1.5} />
                  <span className="font-mono text-xs text-muted">
                    {number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <Eyebrow>One platform. Three foundations.</Eyebrow>
            <h2 className="section-title mt-5">
              The right surface
              <br />
              for the work.
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-muted">
              Persevere HCM is a full-stack product: a web application, a
              backend API, and a mobile application. Each forms part of the
              human capital management platform.
            </p>
            <ButtonLink
              href="https://perseverehcm.com/"
              external
              variant="secondary"
              className="mt-8"
            >
              Visit Persevere HCM
            </ButtonLink>
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line bg-white px-7 sm:px-9">
            {[
              {
                icon: Monitor,
                title: "Web application",
                text: "A browser-based workspace for managing workforce operations, the employee lifecycle, and performance.",
              },
              {
                icon: CodeXml,
                title: "Backend API",
                text: "The application foundation supporting the platform’s workforce management capabilities.",
              },
              {
                icon: Smartphone,
                title: "Mobile application",
                text: "A mobile surface within the Persevere HCM product, alongside its web application and backend.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-5 py-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-brand">
                  <Icon size={21} strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell pb-20 md:pb-28">
        <div className="grid gap-8 rounded-2xl border border-line bg-object p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <Eyebrow>Part of a wider product portfolio</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              Managing a practice, too?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-body">
              Meet CPMS, our practice management platform in private preview.
              Follow the work from referral and intake to billing and payroll.
            </p>
          </div>
          <ButtonLink href="/products/cpms" variant="secondary">
            Explore CPMS
          </ButtonLink>
        </div>
      </section>
      <FinalCTA
        eyebrow="Let’s talk workforce"
        title="Start with your people. Build from there."
        description="Explore Persevere HCM, or tell us about your organization and the work you want to connect."
      />
    </>
  );
}
