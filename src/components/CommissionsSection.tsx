"use client";

import Script from "next/script";
import { commissionSteps } from "@/data/site-content";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const TALLY_FORM_URL = "https://tally.so/r/7RB040";
const TALLY_EMBED_URL =
  "https://tally.so/embed/7RB040?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

const loadTallyEmbeds = () => window.Tally?.loadEmbeds();

export default function CommissionsSection() {
  return (
    <section
      id="commissions"
      aria-labelledby="commissions-heading"
      className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          Now Accepting Commissions
        </p>
        <h1
          id="commissions-heading"
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
        >
          Commission a Painting
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-soft-brown">
          Ashley paints custom original watercolors (and acrylics on request)
          of the places, florals, catches, and memories that matter to you.
          Share your idea below and she’ll follow up personally to talk
          through the details.
        </p>
      </div>

      <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-10">
        {commissionSteps.map((step, index) => (
          <li key={step.title} className="border-t border-sand/70 pt-5">
            <span className="font-display text-2xl italic text-olive">
              {index + 1}
            </span>
            <h3 className="mt-2 font-display text-xl tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-soft-brown">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-10 font-serif italic text-taupe">
        Sizes from 5×7 to 30×40, plus custom. Watercolor on paper or acrylic
        on canvas. Pricing is quoted per piece.
      </p>

      <div className="mx-auto mt-12 max-w-[720px]">
        <div className="deckle-shadow">
          <div className="deckle bg-oatmeal px-5 py-8 sm:px-10 sm:py-12">
            <iframe
              data-tally-src={TALLY_EMBED_URL}
              width="100%"
              height="320"
              loading="lazy"
              title="Commission a Custom Painting"
              className="block w-full border-0"
            />
          </div>
        </div>
        <p className="mt-6 text-center font-sans text-sm text-soft-brown">
          <a
            href={TALLY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 decoration-olive/60 transition-colors hover:text-deep-brown"
          >
            Open the commission form
          </a>
        </p>
      </div>

      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="lazyOnload"
        onLoad={loadTallyEmbeds}
        onReady={loadTallyEmbeds}
      />
    </section>
  );
}
