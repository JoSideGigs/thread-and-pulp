import Image from "next/image";
import Link from "next/link";
import { heroImage } from "@/data/site-content";

export default function HeroSection() {
  return (
    <section className="border-b border-sand/60 bg-oatmeal">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-12 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.28em] text-olive">
            <span aria-hidden="true" className="h-px w-10 bg-olive/70" />
            Painted by hand
          </p>
          <h1 className="mt-7 font-display text-[2.5rem] leading-[1.06] tracking-tight text-deep-brown sm:text-[3.4rem] lg:text-[3.9rem]">
            Original Watercolors
            <br className="hidden sm:block" />{" "}
            for <em className="text-soft-brown">Artful Homes</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-soft-brown sm:text-xl">
            Fine art, textiles, and quietly timeless collections inspired by
            nature, home, and Southern living.
          </p>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#notify"
              className="w-full border border-soft-brown px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-deep-brown transition-colors hover:border-olive hover:bg-olive hover:text-paper sm:w-auto"
            >
              Notify Me at Launch
            </a>
            <Link
              href="/commissions"
              className="w-full border border-sand px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-soft-brown transition-colors hover:border-olive hover:text-deep-brown sm:w-auto"
            >
              Commission a Painting
            </Link>
            <p className="font-serif text-lg italic text-taupe">
              The first collections are opening soon.
            </p>
          </div>
        </div>
        <figure className="lg:col-span-6">
          <div className="border border-sand/60 bg-paper p-3 shadow-[0_2px_10px_rgba(102,81,66,0.10)] sm:p-4">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={heroImage.image}
                alt={heroImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
