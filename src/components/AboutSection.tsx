export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          Behind the Brush
        </p>
        <h2
          id="about-heading"
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
        >
          The Artist Behind the Atelier
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-soft-brown">
          <p>
            Thread &amp; Pulp Atelier is my independent creative studio, where
            I explore color, movement, nature, and the beauty found in
            everyday life.
          </p>
          <p>
            From expressive acrylic paintings to delicate watercolor studies,
            each piece begins by hand. The atelier is a place for artistic
            exploration, thoughtful craftsmanship, and an appreciation for the
            individuality of original art.
          </p>
          <p>
            My work explores color, nature, movement, and the quiet beauty
            found in everyday life. Working primarily in acrylic and
            watercolor, I am drawn to the expressive possibilities of paint
            and the individuality that comes from creating something by hand.
          </p>
          <p>
            The name Thread &amp; Pulp reflects the studio’s beginnings and its
            continuing evolution. Pulp honors the watercolor paper where so
            many ideas first take shape, while Thread represents the patterns
            and textiles those paintings may eventually become.
          </p>
          <p>
            Although the studio has grown beyond its original
            watercolor-focused beginnings, the foundation remains the same: an
            appreciation for the painted hand and the beauty of original
            artwork.
          </p>
          <p>
            Thread &amp; Pulp Atelier is a place for artistic exploration,
            thoughtful craftsmanship, and artwork that becomes part of the
            spaces and lives we collect over time.
          </p>
        </div>
      </div>
    </section>
  );
}
