"use client";

import { useState, type FormEvent } from "react";

// TEMPORARY: This form is client-side only for the launch preview. It
// validates the address and shows a success state, but does not send or
// store the email anywhere. Backend storage will be added after the
// visual site is approved.
export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("success");
  };

  return (
    <section
      id="notify"
      aria-labelledby="notify-heading"
      className="border-t border-edge bg-oatmeal"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-xl border border-edge bg-paper px-6 py-12 text-center sm:px-12 sm:py-14">
          <h2
            id="notify-heading"
            className="font-display text-3xl leading-snug tracking-tight"
          >
            Be first to know when the studio opens.
          </h2>
          <p className="mt-5 leading-relaxed text-soft-brown">
            Join the studio list for launch announcements, original artwork
            releases, and first looks at new collections.
          </p>

          <div aria-live="polite">
            {status === "success" ? (
              <div className="mt-9 border border-olive/50 bg-oatmeal px-6 py-8">
                <p className="font-display text-xl italic tracking-tight">
                  You’re on the studio list.
                </p>
                <p className="mt-2 text-soft-brown">
                  We’ll let you know when Thread &amp; Pulp Atelier opens.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-9">
                <label
                  htmlFor="notify-email"
                  className="block text-left font-sans text-xs uppercase tracking-[0.18em] text-soft-brown"
                >
                  Email address
                </label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="notify-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    aria-invalid={status === "error"}
                    aria-describedby={
                      status === "error" ? "notify-error" : undefined
                    }
                    placeholder="you@example.com"
                    className="w-full border border-soft-brown/40 bg-paper px-4 py-3 font-sans text-sm text-deep-brown placeholder:text-taupe/70 focus:border-soft-brown focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="border border-deep-brown bg-deep-brown px-7 py-3 font-sans text-xs uppercase tracking-[0.18em] text-paper transition-colors hover:bg-transparent hover:text-deep-brown"
                  >
                    Notify Me
                  </button>
                </div>
                {status === "error" && (
                  <p
                    id="notify-error"
                    className="mt-3 text-left font-sans text-sm text-soft-brown"
                  >
                    Please enter a valid email address — for example,
                    you@example.com.
                  </p>
                )}
              </form>
            )}
          </div>

          <p className="mt-7 font-sans text-xs leading-relaxed text-taupe">
            No spam. Just collection launches, original artwork releases, and
            studio notes.
          </p>
        </div>
      </div>
    </section>
  );
}
