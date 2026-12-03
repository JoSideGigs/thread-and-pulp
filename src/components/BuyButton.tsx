"use client";

import { useState } from "react";

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

export default function BuyButton({ slug }: { slug: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.ok && typeof data.url === "string") {
        window.location.assign(data.url);
        return;
      }
      setError(typeof data?.error === "string" ? data.error : GENERIC_ERROR);
    } catch {
      setError(GENERIC_ERROR);
    }
    setPending(false);
  };

  return (
    <div aria-live="polite">
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="border border-soft-brown px-8 py-3.5 font-sans text-xs uppercase tracking-[0.18em] text-deep-brown transition-colors hover:border-olive hover:bg-olive hover:text-paper disabled:cursor-wait disabled:opacity-60 disabled:hover:border-soft-brown disabled:hover:bg-transparent disabled:hover:text-deep-brown"
      >
        {pending ? "One moment…" : "Buy this original"}
      </button>
      {error && (
        <p className="mt-3 font-sans text-sm text-soft-brown">{error}</p>
      )}
    </div>
  );
}
