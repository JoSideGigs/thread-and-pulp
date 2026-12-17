"use client";

import { useId } from "react";
import Honeypot from "@/components/Honeypot";
import { useSignup } from "@/components/useSignup";

// Print updates only. These addresses are kept apart from The Atelier Post
// and are not added to the newsletter.
export default function PrintInterestForm() {
  const id = useId();
  const signup = useSignup("prints", "Homepage prints note");
  const { status, isSubmitting } = signup;

  if (status.state === "success") {
    return (
      <p
        aria-live="polite"
        className="mx-auto mt-7 max-w-md border border-olive/50 bg-paper px-6 py-5 font-display text-lg italic tracking-tight"
      >
        Thank you! I\u2019ll write when the prints are ready.
      </p>
    );
  }

  return (
    <form
      onSubmit={signup.onSubmit}
      noValidate
      className="relative mx-auto mt-7 max-w-md"
    >
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          value={signup.email}
          onChange={(event) => signup.onEmailChange(event.target.value)}
          disabled={isSubmitting}
          aria-invalid={status.state === "error"}
          aria-describedby={status.state === "error" ? `${id}-error` : `${id}-note`}
          placeholder="Your email address"
          className="w-full min-w-0 border border-sand bg-paper px-4 py-3 font-sans text-sm text-deep-brown placeholder:text-taupe focus:border-soft-brown focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="shrink-0 whitespace-nowrap border border-deep-brown bg-deep-brown px-6 py-3 font-sans text-xs uppercase tracking-[0.18em] text-paper! transition-colors hover:border-olive hover:bg-olive disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Sending\u2026" : "Notify Me"}
        </button>
      </div>
      <Honeypot value={signup.website} onChange={signup.setWebsite} />
      <div aria-live="polite">
        {status.state === "error" ? (
          <p id={`${id}-error`} className="mt-3 font-sans text-sm text-soft-brown">
            {status.message}
          </p>
        ) : (
          <p id={`${id}-note`} className="mt-3 font-sans text-xs text-taupe">
            One note when the print collection opens. Nothing else.
          </p>
        )}
      </div>
    </form>
  );
}
