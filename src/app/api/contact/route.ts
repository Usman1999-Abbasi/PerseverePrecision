import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { getContactDestination } from "@/lib/contact-delivery";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;

function hasSameOrigin(request: Request, origin: string) {
  try {
    const requestUrl = new URL(request.url);
    const protocol =
      request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
      requestUrl.protocol.slice(0, -1);
    const host = request.headers.get("host") || requestUrl.host;
    return new URL(origin).origin === `${protocol}://${host}`;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    (origin && !hasSameOrigin(request, origin)) ||
    (!origin && request.headers.get("sec-fetch-site") === "cross-site")
  ) {
    return NextResponse.json(
      {
        error:
          "This request could not be verified. Refresh the page and try again.",
      },
      { status: 403 },
    );
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "Please submit the inquiry using the contact form." },
      { status: 415 },
    );
  }

  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Your inquiry is too long. Please shorten your message." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (Buffer.byteLength(text, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Your inquiry is too long. Please shorten your message." },
        { status: 413 },
      );
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json(
      { error: "We could not read your inquiry. Please try again." },
      { status: 400 },
    );
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fields: result.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const destination = getContactDestination();
  if (!destination) {
    return NextResponse.json(
      {
        error:
          "We couldn't send this through the form just now. Please email us directly at info@persevereprecision.com and we'll get back to you shortly.",
      },
      { status: 503 },
    );
  }

  try {
    const token = process.env.CONTACT_WEBHOOK_TOKEN;
    const { practiceType, providerCount, ...data } = result.data;
    const response = await fetch(destination, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        ...data,
        ...(data.interest === "cpms"
          ? { practiceType, providerCount: Number(providerCount) }
          : {}),
        source: "persevereprecision.com",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
      redirect: "error",
    });

    if (!response.ok) throw new Error("Delivery rejected");

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "We couldn’t confirm delivery. Your details are still here, so you can try again.",
      },
      { status: 502 },
    );
  }
}
