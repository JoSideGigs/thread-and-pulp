import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const UNAVAILABLE_MESSAGE =
  "Signup is temporarily unavailable. Please try again in a moment.";

export async function POST(request: Request) {
  let email: unknown;
  try {
    const body = await request.json();
    email = body?.email;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  if (typeof email !== "string" || email.trim().length === 0) {
    return NextResponse.json(
      { ok: false, error: "Please enter an email address." },
      { status: 400 },
    );
  }

  const trimmedEmail = email.trim();
  if (
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    console.error(
      "notify route: RESEND_API_KEY, RESEND_FROM_EMAIL, or CONTACT_TO_EMAIL is not configured",
    );
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: "New Thread & Pulp studio list signup",
      text: [
        "A new visitor joined the Thread & Pulp Atelier studio list.",
        "",
        "Email:",
        trimmedEmail,
        "",
        "Source:",
        "Website studio list form",
      ].join("\n"),
    });

    if (error) {
      // Log only the error name; never forward Resend details to the client.
      console.error(`notify route: Resend send failed (${error.name})`);
      return NextResponse.json(
        { ok: false, error: UNAVAILABLE_MESSAGE },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    console.error("notify route: unexpected error while sending notification");
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 500 },
    );
  }
}
