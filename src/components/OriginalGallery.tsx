"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { OriginalImage } from "@/data/site-content";

const TILE =
  "border border-sand/50 bg-paper shadow-[0_1px_6px_rgba(102,81,66,0.07)]";

// Thumbnails + one large image on desktop; a swipeable scroll-snap track on
// phones. Images use object-contain so artwork is never cropped.
export default function OriginalGallery({
  images,
}: {
  images: OriginalImage[];
}) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLUListElement>(null);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  const goTo = (index: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
    setActive(index);
  };

  const current = images[active] ?? images[0];
  const caption = current.caption && (
    <p className="mt-3 font-serif text-sm italic text-taupe">
      {current.caption}
    </p>
  );

  return (
    <div>
      {/* Phone / tablet: swipe */}
      <div className="lg:hidden">
        <ul
          ref={track}
          onScroll={onScroll}
          aria-label="Painting images, swipe for more"
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <li key={image.src} className="w-full shrink-0 snap-center">
              <div className={TILE}>
                <div className="relative aspect-square">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-contain p-3"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
        {images.length > 1 && (
          <div className="mt-4 flex justify-center gap-2">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={index === active}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    index === active ? "bg-olive" : "bg-sand"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
        {caption}
      </div>

      {/* Desktop: large image + thumbnails */}
      <div className="hidden lg:block">
        <div className={TILE}>
          <div className="relative aspect-square">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="50vw"
              className="object-contain p-4"
            />
          </div>
        </div>
        {caption}
        {images.length > 1 && (
          <ul className="mt-4 grid grid-cols-5 gap-3">
            {images.map((image, index) => (
              <li key={image.src}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-current={index === active}
                  className={`relative block aspect-square w-full border bg-paper ${
                    index === active
                      ? "border-olive"
                      : "border-sand/50 opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="10vw"
                    className="object-contain p-1.5"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
