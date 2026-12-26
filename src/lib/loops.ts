const LOOPS_UPDATE_URL = "https://app.loops.so/api/v1/contacts/update";

export type LoopsContact = { email: string } & Record<string, string | boolean>;

// Creates the contact in Loops when the address is new, or updates the one
// already there, so nobody is duplicated and fields not named here are left
// alone. Server-side only: the key never reaches the browser.
// Returns true when Loops accepted it. Never throws.
export async function upsertLoopsContact(
  contact: LoopsContact,
  caller: string,
): Promise<boolean> {
  const apiKey = process.env.LOOPS_API_KEY;
  if (!apiKey) {
    console.error(`${caller}: LOOPS_API_KEY is not configured`);
    return false;
  }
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
      // Log only the status; contact details stay out of the logs.
      console.error(`${caller}: Loops update failed (${response.status})`);
      return false;
    }
    return true;
  } catch {
    console.error(`${caller}: could not reach Loops`);
    return false;
  }
}
