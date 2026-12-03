"use client";

import { useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "error"; message: string }
  | { state: "success" };

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus({
        state: "error",
        message:
          "Please enter a valid email address — for example, you@example.com.",
      });
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.ok) {
        setStatus({ state: "success" });
        return;
      }
      setStatus({
        state: "error",
        message:
          typeof data?.error === "string"
            ? data.error
            : "Something went wrong. Please try again in a moment.",
      });
    } catch {
      setStatus({
        state: "error",
        message: "Something went wrong. Please try again in a moment.",
      });
    }
  };

  const isSubmitting = status.state === "submitting";

  return (
    <section
      id="notify"
      aria-labelledby="notify-heading"
      className="border-t border-sand/60 bg-oatmeal"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-xl border border-sand/60 bg-paper px-6 py-12 text-center shadow-[0_2px_10px_rgba(102,81,66,0.08)] sm:px-12 sm:py-14">
          <h2
            id="notify-heading"
            className="font-display text-3xl leading-snug tracking-tight"
          >
            Letters from the <em>Atelier</em>
          </h2>
          <p className="mt-5 leading-relaxed text-soft-brown">
            An occasional note from the studio, sharing new paintings, works
            in progress, collection previews, and the stories behind the
            artwork.
          </p>

          <div aria-live="polite">
            {status.state === "success" ? (
              <div className="mt-9 border border-olive/50 bg-oatmeal px-6 py-8">
                <p className="font-display text-xl italic tracking-tight">
                  You’re on the studio list.
                </p>
                <p className="mt-2 text-soft-brown">
                  Thank you for joining. I’ll share new paintings and news
                  from the studio.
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
                      if (status.state === "error") {
                        setStatus({ state: "idle" });
                      }
                    }}
                    disabled={isSubmitting}
                    aria-invalid={status.state === "error"}
                    aria-describedby={
                      status.state === "error" ? "notify-error" : undefined
                    }
                    placeholder="you@example.com"
                    className="w-full border border-sand bg-paper px-4 py-3 font-sans text-sm text-deep-brown placeholder:text-taupe/70 focus:border-soft-brown focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="border border-soft-brown px-7 py-3 font-sans text-xs uppercase tracking-[0.18em] text-deep-brown transition-colors hover:border-olive hover:bg-olive hover:text-paper disabled:cursor-wait disabled:opacity-60 disabled:hover:border-soft-brown disabled:hover:bg-transparent disabled:hover:text-deep-brown"
                  >
                    {isSubmitting ? "Sending…" : "Join the Studio List"}
                  </button>
                </div>
                {status.state === "error" && (
                  <p
                    id="notify-error"
                    className="mt-3 text-left font-sans text-sm text-soft-brown"
                  >
                    {status.message}
                  </p>
                )}
              </form>
            )}
          </div>

          <p className="mt-7 font-sans text-xs leading-relaxed text-taupe">
            No spam. Just new artwork, studio notes, and previews of what’s
            coming.
          </p>
        </div>
      </div>
    </section>
  );
}
