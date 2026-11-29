"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";

type ContactFormProps = {
  initialInterest: ContactValues["interest"];
  deliveryAvailable: boolean;
};

const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-[#232b37] outline-none transition placeholder:text-muted hover:border-[#72747e] focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:opacity-60 aria-[invalid=true]:border-[#db0000] aria-[invalid=true]:focus:ring-[#db0000]/10";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-sm text-[#db0000]">
      {message}
    </p>
  ) : null;
}

export function ContactForm({
  initialInterest,
  deliveryAvailable,
}: ContactFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      interest: initialInterest,
      practiceType: "",
      providerCount: "",
      phone: "",
      message: "",
    },
  });
  const interest = watch("interest");

  async function onSubmit(values: ContactValues) {
    setSubmitError(null);
    if (!deliveryAvailable) {
      setSubmitError(
        "Inquiry delivery is currently unavailable. Your message has not been sent.",
      );
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result: {
        success?: boolean;
        error?: string;
        fields?: Record<string, string[]>;
      } = await response.json();
      if (!response.ok || result.success !== true) {
        if (result.fields) {
          for (const [field, messages] of Object.entries(result.fields)) {
            if (field in values && messages[0]) {
              setError(field as keyof ContactValues, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setSubmitError(
          result.error || "We couldn’t confirm delivery. Please try again.",
        );
        return;
      }

      setSent(true);
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setSubmitError(
        "We couldn’t connect. Your details are still here  check your connection and try again.",
      );
    }
  }

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="rounded-[28px] border border-line bg-white px-7 py-14 outline-none sm:px-10"
        role="status"
      >
        <div className="mb-7 flex size-14 items-center justify-center rounded-full bg-green-soft text-green">
          <Check size={26} aria-hidden="true" />
        </div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-green">
          {interest === "cpms"
            ? "Demo request received"
            : "Inquiry delivered"}
        </p>
        <h2 className="text-3xl font-medium tracking-[-0.04em]">
          {interest === "cpms"
            ? "Your CPMS demo request is on its way to our team."
            : "Thank you for the context."}
        </h2>
        <p className="mt-4 max-w-md text-base leading-7 text-muted">
          {interest === "cpms"
            ? "A member of our team will reach out within 1 business day at the email you provided to schedule your CPMS walkthrough."
            : "Your inquiry has been delivered to our team. We'll follow up within 1 business day at the email you provided."}
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setSubmitError(null);
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          Return to your inquiry <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[28px] border border-line bg-white p-6 shadow-[0_12px_50px_-30px_rgba(22,29,38,0.15)] sm:p-9"
    >
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-line pb-6">
        <h2 className="text-xl font-medium tracking-[-0.025em]">
          Tell us what you’re working on.
        </h2>
        <span className="hidden shrink-0 text-xs text-muted sm:inline">
          * Required
        </span>
      </div>

      {!deliveryAvailable && (
        <div
          role="status"
          className="mb-7 flex gap-3 rounded-xl border border-amber bg-amber-soft p-4 text-sm leading-6 text-[#232b37]"
        >
          <CircleAlert
            size={19}
            className="mt-0.5 shrink-0 text-amber"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold">
              Inquiry delivery is currently unavailable.
            </strong>{" "}
            This form cannot send your message yet. Please check back soon.
          </p>
        </div>
      )}

      <fieldset
        disabled={isSubmitting}
        className="space-y-5 disabled:opacity-70"
      >
        <legend className="sr-only">Contact details and product inquiry</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="text-sm font-medium">
              Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              autoComplete="name"
              required
              {...register("name")}
              className={inputClass}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              placeholder="Your full name"
              maxLength={100}
            />
            <FieldError id="name-error" message={errors.name?.message} />
          </div>
          <div>
            <label htmlFor="contact-email" className="text-sm font-medium">
              Work email <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              {...register("email")}
              className={inputClass}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="you@company.com"
              maxLength={254}
            />
            <FieldError id="email-error" message={errors.email?.message} />
          </div>
        </div>
        <div>
          <label htmlFor="contact-company" className="text-sm font-medium">
            Company or practice <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-company"
            autoComplete="organization"
            required
            {...register("company")}
            className={inputClass}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "company-error" : undefined}
            placeholder="Organization name"
            maxLength={160}
          />
          <FieldError id="company-error" message={errors.company?.message} />
        </div>
        <div>
          <label htmlFor="contact-interest" className="text-sm font-medium">
            I’m interested in <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-interest"
            required
            {...register("interest")}
            className={inputClass}
            aria-invalid={!!errors.interest}
            aria-describedby={errors.interest ? "interest-error" : undefined}
          >
            <option value="general">A conversation with your team</option>
            <option value="hrms">Enterprise HRMS</option>
            <option value="cpms">CPMS  request a demo</option>
            <option value="ai">AI agents & automation</option>
          </select>
          <FieldError id="interest-error" message={errors.interest?.message} />
        </div>
        {interest === "cpms" && (
          <div className="rounded-xl border border-line bg-[#f3f3f7] p-4 sm:p-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#232b37]">
              A little about your practice
            </p>
            <div className="grid gap-5 sm:grid-cols-[1.5fr_1fr]">
              <div>
                <label
                  htmlFor="contact-practice"
                  className="text-sm font-medium"
                >
                  Practice type <span aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-practice"
                  required
                  {...register("practiceType")}
                  className={inputClass}
                  aria-invalid={!!errors.practiceType}
                  aria-describedby={
                    errors.practiceType ? "practice-error" : undefined
                  }
                >
                  <option value="">Select a practice type</option>
                  <option value="Primary care">Primary care</option>
                  <option value="Specialty clinic">Specialty clinic</option>
                  <option value="ABA therapy">ABA therapy</option>
                  <option value="Mental and behavioral health">
                    Mental & behavioral health
                  </option>
                  <option value="Billing company">Billing company</option>
                  <option value="Other outpatient practice">
                    Other outpatient practice
                  </option>
                </select>
                <FieldError
                  id="practice-error"
                  message={errors.practiceType?.message}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-providers"
                  className="text-sm font-medium"
                >
                  Providers <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-providers"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={10000}
                  required
                  {...register("providerCount")}
                  className={inputClass}
                  aria-invalid={!!errors.providerCount}
                  aria-describedby={
                    errors.providerCount ? "providers-error" : undefined
                  }
                  placeholder="e.g. 12"
                />
                <FieldError
                  id="providers-error"
                  message={errors.providerCount?.message}
                />
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#232b37]">
              CPMS is in private preview. This inquiry requests a conversation
              and demonstration, not access to a live public service.
            </p>
          </div>
        )}
        <div>
          <label htmlFor="contact-phone" className="text-sm font-medium">
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
            className={inputClass}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder="Include country code"
            maxLength={40}
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="contact-message" className="text-sm font-medium">
            What would you like to improve? <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            {...register("message")}
            className={`${inputClass} min-h-32 resize-y`}
            aria-invalid={!!errors.message}
            aria-describedby={`message-help${errors.message ? " message-error" : ""}`}
            placeholder="Tell us about your workflow, your team, and what you need."
            maxLength={5000}
          />
          <p
            id="message-help"
            className="mt-2 text-xs leading-5 text-muted"
          >
            Please keep patient information, passwords, and other sensitive
            details out of your message.
          </p>
          <FieldError id="message-error" message={errors.message?.message} />
        </div>
      </fieldset>

      {submitError && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-[#db0000] bg-[#ffe0e0] p-4 text-sm leading-6 text-[#232b37]"
        >
          {submitError}
        </p>
      )}

      <div className="mt-7 border-t border-line pt-6">
        <button
          type="submit"
          disabled={isSubmitting || !deliveryAvailable}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#232b37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-[#dedee3] disabled:text-[#232b37] sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={17}
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />{" "}
              Sending inquiry…
            </>
          ) : deliveryAvailable ? (
            <>
              Send inquiry <ArrowUpRight size={17} aria-hidden="true" />
            </>
          ) : (
            "Inquiry delivery unavailable"
          )}
        </button>
        <p className="mt-4 max-w-md text-xs leading-5 text-muted">
          We’ll use the details you provide to understand and respond to your
          inquiry.
        </p>
      </div>
    </form>
  );
}
