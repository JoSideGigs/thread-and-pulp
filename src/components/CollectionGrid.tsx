import Image from "next/image";
import { collections, type Collection } from "@/data/site-content";

const cardLayouts = [
  { span: "lg:col-span-5", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-7", aspect: "aspect-[4/3]" },
  { span: "lg:col-span-5", aspect: "aspect-[4/3]" },
  { span: "lg:col-span-7", aspect: "aspect-[4/3]" },
];

function StatusLabel({ status }: { status: string }) {
  return (
    <p className="mt-4 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-olive">
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-olive" />
      {status}
    </p>
  );
}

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
        <StatusLabel status={collection.status} />
      </div>
    );
  }

  return (
    <div>
      <div className="border border-sand/50 bg-linen/40 p-2 shadow-[0_1px_6px_rgba(102,81,66,0.07)] sm:p-2.5">
        <div className={`relative overflow-hidden ${aspect}`}>
          <Image
            src={collection.image}
            alt={collection.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <h3 className="mt-5 font-display text-2xl tracking-tight">
        {collection.name}
      </h3>
      <p className="mt-2 max-w-md leading-relaxed text-soft-brown">
        {collection.description}
      </p>
      <StatusLabel status={collection.status} />
    </div>
  );
}

export default function CollectionGrid() {
  return (
    <section
      id="textile-studio"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-6xl px-6 pb-16 pt-14 lg:px-8 lg:pb-20 lg:pt-16"
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          A Glimpse of What’s to Come
        </p>
        <h2
          id="collections-heading"
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
        >
          The Textile Studio
        </h2>
        <p className="mt-3 font-serif text-xl italic text-taupe">
          From the painted page to the collected home.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-soft-brown">
          An evolving collection of hand-painted designs, thoughtfully
          translated into fabrics, wallpaper, and textiles for everyday
          living. The Textile Studio is an extension of my artistic practice
          and is currently in development.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-x-10">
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
