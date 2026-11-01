import { ButtonLink, Eyebrow } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="container-shell section-pad min-h-[65vh] flex flex-col items-start justify-center">
      <Eyebrow>404 / A DIFFERENT PATH</Eyebrow>
      <h1 className="page-title max-w-xl">
        This page isn’t
        <br />
        part of the plan.
      </h1>
      <p className="lead mt-6 mb-8">
        Let’s get you back to our products and the work that matters.
      </p>
      <ButtonLink href="/">Back to the homepage</ButtonLink>
    </section>
  );
}
