import AtelierPostForm from "@/components/AtelierPostForm";
import { atelierPost } from "@/data/atelier-post";

// Homepage signup, set like a letter from the studio: a sheet of torn-edge
// paper with a postmark, on a linen ground.
export default function AtelierPostSection() {
  return (
    <section
      id="notify"
      aria-labelledby="atelier-post-heading"
      className="scroll-mt-24 border-y border-sand/60 bg-oatmeal"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="deckle-shadow mx-auto max-w-2xl">
          <div className="deckle relative bg-paper px-7 py-14 text-center sm:px-16 sm:py-16">
            <Postmark />
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
              Letters from the studio
            </p>
            <h2
              id="atelier-post-heading"
              className="mt-5 font-display text-4xl italic tracking-tight sm:text-5xl"
            >
              {atelierPost.heading}
            </h2>
            <p className="mt-4 font-serif text-xl italic text-taupe">
              {atelierPost.subheading}
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-7 flex w-40 items-center gap-3 text-olive/70"
            >
              <span className="h-px flex-1 bg-current" />
              <span className="h-1 w-1 rounded-full bg-current" />
              <span className="h-px flex-1 bg-current" />
            </div>
            <p className="mx-auto mt-7 max-w-lg text-pretty text-lg leading-relaxed text-soft-brown">
              {atelierPost.description}
            </p>
            <div className="mx-auto mt-9 max-w-lg">
              <AtelierPostForm variant="letter" source="Homepage" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Decorative ring in the corner of the letter, like a cancelled stamp.
function Postmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="pointer-events-none absolute right-5 top-5 hidden h-24 w-24 rotate-12 text-olive/60 sm:block"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="50" cy="50" r="46" strokeWidth="1" />
      <circle cx="50" cy="50" r="30" strokeWidth="1" />
      <path id="postmark-arc" d="M50 50 m-38 0 a38 38 0 1 1 76 0" stroke="none" />
      <text
        fill="currentColor"
        stroke="none"
        fontSize="6.5"
        letterSpacing="1.3"
        className="font-sans uppercase"
      >
        <textPath href="#postmark-arc" startOffset="50%" textAnchor="middle">
          Thread &amp; Pulp Atelier
        </textPath>
      </text>
      <text
        x="50"
        y="48"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="9"
        letterSpacing="1.5"
        className="font-sans uppercase"
      >
        Monthly
      </text>
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="9"
        letterSpacing="1.5"
        className="font-sans uppercase"
      >
        Post
      </text>
    </svg>
  );
}
