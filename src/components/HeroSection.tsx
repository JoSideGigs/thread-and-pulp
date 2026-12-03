import Image from "next/image";
import Link from "next/link";
import { getOriginalBySlug } from "@/data/originals";

export default function HeroSection() {
  const image = getOriginalBySlug("in-her-own-time")?.images[0];

  return (
    <section className="border-b border-sand/60 bg-oatmeal">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-12 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.28em] text-olive">
            <span aria-hidden="true" className="h-px w-10 bg-olive/70" />
            Painted by hand
          </p>
          <h1 className="mt-7 font-display text-[2.5rem] leading-[1.06] tracking-tight text-deep-brown sm:text-[3.4rem] lg:text-[3.9rem]">
            Art for a <em className="text-soft-brown">Life Well Collected</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-soft-brown sm:text-xl">
            Original paintings exploring color, nature, movement, and the quiet
            beauty of everyday life. Discover an evolving collection of fine
            art, painted by hand.
          </p>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/originals"
              className="w-full border border-soft-brown px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-deep-brown transition-colors hover:border-olive hover:bg-olive hover:text-paper sm:w-auto"
            >
              Explore Original Art
            </Link>
            <a
              href="#about"
              className="w-full border border-sand px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-soft-brown transition-colors hover:border-olive hover:text-deep-brown sm:w-auto"
            >
              Meet the Artist
            </a>
          </div>
        </div>
        {image && (
          <figure className="lg:col-span-6">
            {/* Natural aspect ratio so the painting is shown whole. */}
            <div className="border border-sand/60 bg-paper p-3 shadow-[0_2px_10px_rgba(102,81,66,0.10)] sm:p-4">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
