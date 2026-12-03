import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

// Local preview of unpublished originals. Refuses to run in production, so
// no secret is needed and the hidden listing can never be revealed live.
export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }
  (await draftMode()).enable();
  redirect("/originals");
}
