export default function PrintCollectionNote() {
  return (
    <section
      id="prints"
      aria-labelledby="prints-heading"
      className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-3xl">
        <div className="deckle-shadow">
          <div className="deckle bg-oatmeal px-6 py-10 text-center sm:px-12 sm:py-12">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
              Coming in 2027
            </p>
            <h2
              id="prints-heading"
              className="mt-4 font-display text-3xl tracking-tight sm:text-[2.5rem]"
            >
              The Print Collection
            </h2>
            <p className="mt-3 font-serif text-lg italic text-taupe">
              A new way to collect the artwork you love.
            </p>
            <p className="mx-auto mt-5 max-w-xl text-balance leading-relaxed text-soft-brown">
              In 2027, selected original paintings will become available as
              fine art prints, offering another way to bring the artwork of
              Thread &amp; Pulp Atelier into your home. The collection is
              currently in development.
            </p>
            <a
              href="#notify"
              className="mt-7 inline-block w-full border border-deep-brown bg-deep-brown px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:border-olive hover:bg-olive sm:w-auto"
            >
              Join the Studio List
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
