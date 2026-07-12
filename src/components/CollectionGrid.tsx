import Image from "next/image";
import { collections, type Collection } from "@/data/site-content";

const cardLayouts = [
  { span: "lg:col-span-5", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-7", aspect: "aspect-[4/3]" },
  { span: "lg:col-span-5", aspect: "aspect-[4/3]" },
  { span: "lg:col-span-7", aspect: "aspect-[4/3]" },
];

function CollectionCard({
  collection,
  aspect,
}: {
  collection: Collection;
  aspect: string;
}) {
  if (!collection.image) {
    return (
      <div className="flex h-full min-h-72 flex-col justify-center border border-edge bg-oatmeal px-8 py-12 sm:px-12">
        <h3 className="font-display text-3xl italic tracking-tight">
          {collection.name}
        </h3>
        <p className="mt-4 max-w-sm leading-relaxed text-soft-brown">
          {collection.description}
        </p>
        <p className="mt-6 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
          {collection.status}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`relative overflow-hidden border border-edge ${aspect}`}
      >
        <Image
          src={collection.image}
          alt={collection.imageAlt ?? ""}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-5 font-display text-2xl tracking-tight">
        {collection.name}
      </h3>
      <p className="mt-2 max-w-md leading-relaxed text-soft-brown">
        {collection.description}
      </p>
      <p className="mt-4 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
        {collection.status}
      </p>
    </div>
  );
}

export default function CollectionGrid() {
  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
          The First Collections
        </p>
        <h2
          id="collections-heading"
          className="mt-4 font-display text-3xl tracking-tight sm:text-4xl"
        >
          Shop by Collection
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-soft-brown">
          Each collection begins with original watercolor paintings and grows
          into art, pattern, and pieces for the home.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-x-10">
        {collections.map((collection, index) => (
          <div key={collection.name} className={cardLayouts[index].span}>
            <CollectionCard
              collection={collection}
              aspect={cardLayouts[index].aspect}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
