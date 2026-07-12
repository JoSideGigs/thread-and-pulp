import { productTypes } from "@/data/site-content";

export default function ProductTypeGrid() {
  return (
    <section
      id="browse"
      aria-labelledby="browse-heading"
      className="border-y border-sand/60 bg-oatmeal"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
            <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
            Explore the Atelier
          </p>
          <h2
            id="browse-heading"
            className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
          >
            Made to Live With
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-soft-brown">
            The same hand-painted artwork will be offered across original
            paintings, fine-art reproductions, repeating patterns, textiles,
            and thoughtfully selected pieces for the home.
          </p>
        </div>

        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {productTypes.map((productType, index) => (
            <li
              key={productType.name}
              className="border-t border-soft-brown/30 pt-6"
            >
              <p className="font-display text-lg italic text-sand">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-xl tracking-tight">
                {productType.name}
              </h3>
              <p className="mt-3 leading-relaxed text-soft-brown">
                {productType.description}
              </p>
              <p className="mt-5 font-sans text-xs uppercase tracking-[0.18em] text-olive">
                {productType.status}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
