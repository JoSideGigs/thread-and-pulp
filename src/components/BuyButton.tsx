"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

// Pass `slug` to buy one piece, or `collection` to buy a collection's full set.
type BuyButtonProps = { label?: string } & (
  | { slug: string; collection?: never }
  | { collection: string; slug?: never }
);

export default function BuyButton({
  slug,
  collection,
  label = "Buy this original",
}: BuyButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setPending(true);
    setError(null);
    trackEvent("begin_checkout", {
      items: [{ item_id: collection ? `full-set:${collection}` : slug }],
    });
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(collection ? { collection } : { slug }),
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
        {pending ? "One moment…" : label}
      </button>
      {error && (
        <p className="mt-3 font-sans text-sm text-soft-brown">{error}</p>
      )}
    </div>
  );
}
