import Link from "next/link";

export default function CommissionsTeaser() {
  return (
    <section
      aria-labelledby="commissions-teaser-heading"
      className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-3xl">
        <div className="deckle-shadow">
          <div className="deckle bg-oatmeal px-6 py-10 text-center sm:px-12 sm:py-12">
            <p className="flex items-center justify-center gap-3 font-sans text-xs uppercase tracking-[0.18em] text-olive min-[480px]:tracking-[0.25em]">
              <span aria-hidden="true" className="hidden h-px w-8 bg-olive/60 min-[480px]:block" />
              Now Accepting Commissions
              <span aria-hidden="true" className="hidden h-px w-8 bg-olive/60 min-[480px]:block" />
            </p>
            <h2
              id="commissions-teaser-heading"
              className="mt-4 font-display text-3xl tracking-tight sm:text-[2.5rem]"
            >
              Commission a Painting
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-balance leading-relaxed text-soft-brown">
              Ashley paints custom original watercolors of the places,
              florals, catches, and memories that matter to you.
            </p>
            <p className="mt-4 text-balance font-serif text-sm italic text-taupe sm:text-base">
              Sizes from 5×7 to 30×40, plus custom. Watercolor on paper or
              acrylic on canvas. Pricing is quoted per piece.
            </p>
            <Link
              href="/commissions"
              className="mt-7 inline-block w-full border border-deep-brown bg-deep-brown px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:border-olive hover:bg-olive sm:w-auto"
            >
              Start Your Commission
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
