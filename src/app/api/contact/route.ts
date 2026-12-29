import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { contactFormSchema } from "@/lib/validation";

const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgzlaga";

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const rawBody: unknown = await request.json().catch(() => null);
    const parsed = contactFormSchema.safeParse(rawBody);

    if (!parsed.success) {
      metric("contact.submitted", 1, { outcome: "invalid" });
      return NextResponse.json(
        { error: "Please check your name, email, and message fields." },
        { status: 400 },
      );
    }

    // Silent success for honeypot spam bots
    if (parsed.data.company && parsed.data.company.length > 0) {
      metric("contact.submitted", 1, { outcome: "honeypot" });
      return NextResponse.json({
        ok: true,
        message: "Thank you for reaching out!",
      });
    }

    const endpoint =
      process.env.FORMSPREE_ENDPOINT?.trim() || DEFAULT_FORMSPREE_ENDPOINT;

    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
      }),
    });

    if (!upstream.ok) {
      metric("contact.submitted", 1, { outcome: "upstream_error" });
      return NextResponse.json(
        {
          error:
            "The message service returned an error. Please try emailing raiprabesh775@gmail.com directly.",
        },
        { status: 502 },
      );
    }

    metric("contact.submitted", 1, { outcome: "success" });
    return NextResponse.json({
      ok: true,
      message: "Message sent successfully! I'll get back to you soon.",
    });
  } catch {
    metric("contact.submitted", 1, { outcome: "error" });
    return NextResponse.json(
      { error: "Unexpected error sending message. Please try again later." },
      { status: 500 },
    );
  } finally {
    metric("contact.duration_ms", performance.now() - startedAt);
  }
}
