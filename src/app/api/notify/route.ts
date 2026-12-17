import { NextResponse } from "next/server";

const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOOPS_UPDATE_URL = "https://app.loops.so/api/v1/contacts/update";

const UNAVAILABLE_MESSAGE =
  "Signup is temporarily unavailable. Please try again in a moment.";

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

// Signups go straight to Loops. The update call creates the contact when the
// address is new and updates it when it already exists, so nobody is ever
// duplicated and existing subscribers keep everything already on file.
//
// Which form was used decides which Loops segment the person lands in:
//   "atelier-post" sets studioList  (segment "Studio List", the newsletter)
//   "prints"       sets printInterest (segment "Print Interest")
// A prints signup never sets studioList, so it never joins the newsletter.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Spam protection: the hidden "website" field is only ever filled by bots.
  // Answer as if it worked so they have nothing to learn from.
  if (typeof body?.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const { email, list, source } = body ?? {};
  if (typeof email !== "string" || email.trim().length === 0) {
    return fail("Please enter an email address.", 400);
  }
  const trimmedEmail = email.trim();
  if (
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    return fail("Please enter a valid email address.", 400);
  }
  if (list !== "atelier-post" && list !== "prints") {
    return fail("Invalid request.", 400);
  }

  // Server-side only; never sent to the browser.
  const apiKey = process.env.LOOPS_API_KEY;
  if (!apiKey) {
    console.error("notify route: LOOPS_API_KEY is not configured");
    return fail(UNAVAILABLE_MESSAGE, 500);
  }

  const contact: Record<string, string | boolean> =
    list === "prints"
      ? {
          email: trimmedEmail,
          printInterest: true,
          printSignupSource:
            typeof source === "string" && source.length <= 60
              ? source
              : "Website",
          printInterestDate: new Date().toISOString(),
        }
      : { email: trimmedEmail, studioList: true };

  try {
    const response = await fetch(LOOPS_UPDATE_URL, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
      cache: "no-store",
    });

    if (!response.ok) {
      // Log only the status; never forward Loops details to the visitor.
      console.error(`notify route: Loops update failed (${response.status})`);
      return fail(UNAVAILABLE_MESSAGE, 502);
    }
    return NextResponse.json({ ok: true });
  } catch {
    console.error("notify route: could not reach Loops");
    return fail(UNAVAILABLE_MESSAGE, 502);
  }
}
