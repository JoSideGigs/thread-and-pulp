import { footerLinks } from "@/data/site-content";

export default function SiteFooter() {
  return (
    <footer className="bg-deep-brown text-paper">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-2xl tracking-tight">
              Thread &amp; Pulp Atelier
            </p>
            <p className="mt-2 font-sans text-xs uppercase tracking-[0.2em] text-sand">
              Fine Art • Patterns • Textiles • Home
            </p>
          </div>
          <nav aria-label="Social and contact">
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
        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
