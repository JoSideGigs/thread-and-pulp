"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export interface PurchaseSummary {
  transactionId: string;
  value: number;
  shipping: number;
  items: { item_id: string; item_name: string; price: number; quantity: number }[];
}

// Reports a completed order to Analytics once. Reloading the thank-you page
// does not count it again.
export default function PurchaseEvent({ purchase }: { purchase: PurchaseSummary }) {
  useEffect(() => {
    const key = `purchase-reported:${purchase.transactionId}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      // Storage unavailable; Analytics also ignores repeat transaction ids.
    }

    let attempts = 0;
    // Analytics loads after the page; wait briefly for it.
    const timer = setInterval(() => {
      attempts += 1;
      if (typeof window.gtag === "function") {
        trackEvent("purchase", {
          transaction_id: purchase.transactionId,
          currency: "USD",
          value: purchase.value,
          shipping: purchase.shipping,
          items: purchase.items,
        });
        try {
          sessionStorage.setItem(key, "1");
        } catch {
          // Ignore.
        }
        clearInterval(timer);
      } else if (attempts >= 20) {
        clearInterval(timer);
      }
    }, 500);
    return () => clearInterval(timer);
  }, [purchase]);

  return null;
}
