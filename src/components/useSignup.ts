"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

export type SignupList = "atelier-post" | "prints";

export type SignupStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "error"; message: string }
  | { state: "success" };

// Shared by every signup form. `list` decides where the address goes in
// Loops (see src/app/api/notify/route.ts); `source` records which form.
export function useSignup(list: SignupList, source: string) {
  const [email, setEmail] = useState("");
  // Hidden field real visitors never fill in; bots usually do.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<SignupStatus>({ state: "idle" });

  const onEmailChange = (value: string) => {
    setEmail(value);
    if (status.state === "error") setStatus({ state: "idle" });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus({
        state: "error",
        message:
          "Please enter a valid email address, for example you@example.com.",
      });
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, list, source, website }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.ok) {
        // No email address is sent to Analytics, only which form was used.
        trackEvent("sign_up", { method: list, form: source });
        setStatus({ state: "success" });
        return;
      }
      setStatus({
        state: "error",
        message: typeof data?.error === "string" ? data.error : GENERIC_ERROR,
      });
    } catch {
      setStatus({ state: "error", message: GENERIC_ERROR });
    }
  };

  return {
    email,
    onEmailChange,
    website,
    setWebsite,
    status,
    isSubmitting: status.state === "submitting",
    onSubmit,
  };
}
