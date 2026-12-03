"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-paper">
      <div aria-hidden="true" className="h-0.5 bg-olive/80" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 sm:py-5 lg:px-8">
        <Link href="/" className="inline-block">
          <Image
            src={brandLogo.image}
            alt={brandLogo.alt}
            width={brandLogo.width}
            height={brandLogo.height}
            priority
            sizes="224px"
            className="h-11 w-auto sm:h-14"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    item.emphasized
                      ? "whitespace-nowrap border border-olive/70 px-4 py-2 font-sans text-xs uppercase tracking-[0.15em] text-olive transition-colors hover:bg-olive hover:text-paper"
                      : "whitespace-nowrap font-sans text-xs uppercase tracking-[0.15em] text-soft-brown/90 underline-offset-4 transition-colors hover:text-deep-brown hover:underline hover:decoration-olive/60"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-sand/80 text-soft-brown lg:hidden"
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
          className="border-t border-sand/60 bg-paper lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-6 py-3">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-edge last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-soft-brown"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
