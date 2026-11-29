import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Blocks, HeartPulse, UsersRound } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { isProductInterest } from "@/lib/contact-schema";
import { getContactDestination } from "@/lib/contact-delivery";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss workforce management, request a private preview of CPMS, or explore an AI automation workflow with Persevere Precision.",
  alternates: { canonical: "https://persevereprecision.com/contact" },
  openGraph: {
    title: "Let’s talk about your workflow | Persevere Precision",
    description:
      "Explore Enterprise HRMS, request a CPMS demo, or discuss an AI workflow. Start with the work your team needs to improve.",
    url: "https://persevereprecision.com/contact",
    type: "website",
    siteName: "Persevere Precision",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Let’s talk about your workflow | Persevere Precision",
    description:
      "Explore Enterprise HRMS, request a CPMS demo, or discuss an AI workflow.",
    images: ["/opengraph-image"],
  },
};

export const dynamic = "force-dynamic";

const conversations = [
  {
    icon: UsersRound,
    title: "Workforce operations",
    detail: "Explore Enterprise HRMS for your organization.",
    href: "/products/hrms",
    color: "text-brand bg-blue-soft",
  },
  {
    icon: HeartPulse,
    title: "Practice management",
    detail: "Request a guided look at CPMS in private preview.",
    href: "/products/cpms",
    color: "text-green bg-green-soft",
  },
  {
    icon: Blocks,
    title: "A workflow worth automating",
    detail: "Talk through an AI agent or automation use case.",
    href: "/solutions/ai-agents",
    color: "text-coral bg-coral-soft",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialInterest = isProductInterest(params.interest)
    ? params.interest
    : "general";

  return (
    <div className="bg-paper">
      <section className="container-shell pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:grid-rows-[auto_auto_1fr] lg:gap-x-20 lg:gap-y-0">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="size-1.5 rounded-full bg-brand" /> Let’s talk
            </p>
            <h1 className="max-w-lg text-[clamp(2.75rem,5.3vw,4.4rem)] font-medium leading-[1.07] tracking-[-0.055em] text-ink">
              Good software starts with understanding the work.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-8 text-muted">
              Tell us what your team needs to coordinate, simplify, or connect.
              We’ll start with the workflow.
            </p>
            <a
              href="mailto:info@persevereprecision.com"
              className="text-action mt-6"
            >
              info@persevereprecision.com
            </a>
          </div>

          <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <ContactForm
              initialInterest={initialInterest}
              deliveryAvailable={getContactDestination() !== null}
            />
          </div>

          <div className="space-y-7 border-t border-line pt-8 lg:col-start-1 lg:row-start-2 lg:mt-12">
            {conversations.map(({ icon: Icon, title, detail, href, color }) => (
              <Link
                key={href}
                href={href}
                className="group flex max-w-md items-start gap-4 rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand"
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${color}`}
                >
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="pt-0.5">
                  <span className="flex items-center gap-2 text-[16px] font-semibold text-ink">
                    {title}
                    <ArrowUpRight
                      size={15}
                      className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm leading-6 text-muted">
                    {detail}
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <div className="max-w-md self-start rounded-2xl border border-line p-6 lg:col-start-1 lg:row-start-3 lg:mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-body">
              A useful first conversation
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              A little context goes a long way: your current process, the people
              involved, and where the handoffs get difficult. No polished brief
              needed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
