import { navLinks } from "@/data/nav";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/30 px-5 py-8 sm:px-6 lg:px-8 xl:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © 2026 {site.name}. All rights reserved.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted transition-colors hover:text-violet-soft">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}