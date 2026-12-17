"use client";

import { useId } from "react";
import Honeypot from "@/components/Honeypot";
import { useSignup } from "@/components/useSignup";
import { atelierPost } from "@/data/atelier-post";

// globals.css makes buttons inherit their text color, so button text colors
// below are marked important (the trailing "!").
const styles = {
  // On the cream letter card.
  letter: {
    input:
      "border-sand bg-paper text-deep-brown placeholder:text-taupe focus:border-soft-brown",
    button:
      "border-deep-brown bg-deep-brown text-paper! hover:border-olive hover:bg-olive",
    confirmation: "border-olive/50 bg-paper text-deep-brown",
    error: "text-soft-brown",
  },
  // On the dark brown footer.
  footer: {
    input:
      "border-paper/30 bg-transparent text-paper placeholder:text-sand focus:border-paper",
    button:
      "border-paper/70 text-paper! hover:border-paper hover:bg-paper hover:text-deep-brown!",
    confirmation: "border-paper/30 text-paper",
    error: "text-linen",
  },
};

export default function AtelierPostForm({
  variant,
  source,
}: {
  variant: keyof typeof styles;
  // Which form this is, recorded with the signup.
  source: string;
}) {
  const id = useId();
  const signup = useSignup("atelier-post", source);
  const { status, isSubmitting } = signup;
  const look = styles[variant];

  return (
    <div aria-live="polite">
      {status.state === "success" ? (
        <p
          className={`border px-6 py-6 text-center font-display text-lg italic tracking-tight ${look.confirmation}`}
        >
          {atelierPost.confirmation}
        </p>
      ) : (
        <form onSubmit={signup.onSubmit} noValidate className="relative">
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
              aria-describedby={
                status.state === "error" ? `${id}-error` : undefined
              }
              placeholder={atelierPost.placeholder}
              className={`w-full min-w-0 border px-4 py-3 font-sans text-sm focus:outline-none disabled:opacity-60 ${look.input}`}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className={`shrink-0 whitespace-nowrap border px-6 py-3 font-sans text-xs uppercase tracking-[0.18em] transition-colors disabled:cursor-wait disabled:opacity-60 ${look.button}`}
            >
              {isSubmitting ? "Sending\u2026" : atelierPost.button}
            </button>
          </div>
          <Honeypot value={signup.website} onChange={signup.setWebsite} />
          {status.state === "error" && (
            <p
              id={`${id}-error`}
              className={`mt-3 text-left font-sans text-sm ${look.error}`}
            >
              {status.message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
