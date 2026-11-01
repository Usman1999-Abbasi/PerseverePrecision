import { z } from "zod";

export const productInterests = ["general", "hrms", "cpms", "ai"] as const;

export const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Enter your name.")
      .max(100, "Use 100 characters or fewer."),
    email: z.string().trim().email("Enter a valid work email.").max(254),
    company: z
      .string()
      .trim()
      .min(2, "Enter your company or practice name.")
      .max(160),
    interest: z.enum(productInterests),
    practiceType: z.string().trim().max(100).optional(),
    providerCount: z.string().trim().max(6).optional(),
    phone: z.string().trim().max(40, "Use 40 characters or fewer.").optional(),
    message: z
      .string()
      .trim()
      .min(12, "Tell us a little more — at least 12 characters.")
      .max(5000, "Use 5,000 characters or fewer."),
  })
  .superRefine((data, context) => {
    if (data.interest !== "cpms") return;

    if (!data.practiceType) {
      context.addIssue({
        code: "custom",
        path: ["practiceType"],
        message: "Select your practice type.",
      });
    }

    const count = Number(data.providerCount);
    if (
      !data.providerCount ||
      !Number.isInteger(count) ||
      count < 1 ||
      count > 10000
    ) {
      context.addIssue({
        code: "custom",
        path: ["providerCount"],
        message: "Enter a provider count between 1 and 10,000.",
      });
    }
  });

export type ContactValues = z.infer<typeof contactSchema>;

export function isProductInterest(
  value: unknown,
): value is ContactValues["interest"] {
  return (
    typeof value === "string" &&
    productInterests.includes(value as ContactValues["interest"])
  );
}
