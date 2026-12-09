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
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState<OriginalImage | null>(null);

  const zoomIn = (image: OriginalImage) => {
    setZoomed(image);
    dialog.current?.showModal();
  };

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
                <button
                  type="button"
                  onClick={() => zoomIn(image)}
                  aria-label="View larger image"
                  className="relative block aspect-square w-full cursor-zoom-in"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-contain p-3"
                  />
                </button>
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
          <button
            type="button"
            onClick={() => zoomIn(current)}
            aria-label="View larger image"
            className="relative block aspect-square w-full cursor-zoom-in"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="50vw"
              className="object-contain p-4"
            />
          </button>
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

      {/* Larger view: native dialog gives Esc to close and focus handling. */}
      <dialog
        ref={dialog}
        onClose={() => setZoomed(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-label="Enlarged painting"
        className="m-auto max-h-dvh max-w-[100vw] overflow-visible bg-transparent p-4 backdrop:bg-deep-brown/85"
      >
        {zoomed && (
          <div className="relative">
            <Image
              src={zoomed.src}
              alt={zoomed.alt}
              width={zoomed.width}
              height={zoomed.height}
              quality={90}
              sizes="100vw"
              className="h-auto max-h-[88dvh] w-auto max-w-[92vw] border border-sand/60 bg-paper object-contain p-2"
            />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center border border-sand bg-paper font-sans text-deep-brown"
            >
              <span className="sr-only">Close larger image</span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l12 12M16 4L4 16" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
