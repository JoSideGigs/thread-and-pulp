"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { brandLogo, navigation } from "@/data/site-content";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
        <a href="#top" className="inline-block">
          <Image
            src={brandLogo.image}
            alt={brandLogo.alt}
            width={brandLogo.width}
            height={brandLogo.height}
            priority
            sizes="192px"
            className="h-10 w-auto sm:h-12"
          />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={
                    item.emphasized
                      ? "border border-soft-brown px-4 py-2 font-sans text-xs uppercase tracking-[0.15em] text-soft-brown transition-colors hover:bg-soft-brown hover:text-paper"
                      : "font-sans text-xs uppercase tracking-[0.15em] text-soft-brown transition-colors hover:text-deep-brown"
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-edge text-soft-brown md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">
            {menuOpen ? "Close menu" : "Open menu"}
          </span>
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {menuOpen ? (
              <path d="M4 4l12 12M16 4L4 16" />
            ) : (
              <path d="M2 5.5h16M2 10h16M2 14.5h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="border-t border-edge bg-paper md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-6 py-3">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-edge last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-soft-brown"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
