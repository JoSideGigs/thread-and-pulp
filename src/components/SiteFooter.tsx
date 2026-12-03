import Image from "next/image";
import { brandLogo, footerLinks } from "@/data/site-content";

export default function SiteFooter() {
  return (
    <footer className="bg-deep-brown text-paper">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="flex flex-col items-center text-center">
          {/* Rendered cream via filter so the dark lockup reads on brown. */}
          <Image
            src={brandLogo.image}
            alt={brandLogo.alt}
            width={brandLogo.width}
            height={brandLogo.height}
            sizes="224px"
            className="h-12 w-auto opacity-90 brightness-0 invert sm:h-14"
          />
          <p className="mt-7 font-sans text-xs uppercase tracking-[0.2em] text-sand">
            Original Fine Art · Forthcoming Prints &amp; Textile Design
          </p>
          <nav aria-label="Social and contact" className="mt-8">
            <ul className="flex gap-8">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-xs uppercase tracking-[0.18em] text-linen transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col items-center gap-2 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-sand">
            © 2026 Thread &amp; Pulp Atelier. All rights reserved.
          </p>
          <p className="font-serif text-sm italic text-linen">
            Painted by hand in the South.
          </p>
        </div>
      </div>
    </footer>
  );
}
