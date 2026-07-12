import Image from "next/image";
import { heroImage } from "@/data/site-content";

export default function HeroSection() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="lg:col-span-5">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
          Painted by hand
        </p>
        <h1 className="mt-5 font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
          Original Watercolors for Artful Homes
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-soft-brown">
          Fine art, textiles, and quietly timeless collections inspired by
          nature, home, and Southern living.
        </p>
        <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a
            href="#notify"
            className="w-full border border-deep-brown bg-deep-brown px-7 py-3.5 text-center font-sans text-xs uppercase tracking-[0.18em] text-paper transition-colors hover:bg-transparent hover:text-deep-brown sm:w-auto"
          >
            Notify Me at Launch
          </a>
          <p className="font-serif italic text-taupe">
            The first collections are opening soon.
          </p>
        </div>
      </div>
      <figure className="lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden border border-edge">
          <Image
            src={heroImage.image}
            alt={heroImage.alt}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </figure>
    </section>
  );
}
