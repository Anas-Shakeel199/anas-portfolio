"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/nav";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();

  // Page badalne par mobile menu band ho jaye
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-outline-variant/30 bg-canvas/80 shadow-[0_1px_8px_rgba(0,0,0,0.5)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-gradient font-heading text-sm font-bold text-white shadow-[0_0_16px_rgba(139,92,246,0.35)] transition-transform duration-300 group-hover:scale-105">
              AS
            </span>
            <span className="hidden font-heading text-lg font-bold tracking-tight text-text sm:block xl:text-xl">
              Anas Shakeel
            </span>
          </Link>
          <div className="hidden items-center gap-1.5 rounded-full border border-outline-variant/40 bg-surface-high px-3 py-1 lg:flex">
            <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-mint">
              Available for work
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "font-heading text-sm font-semibold text-violet-soft"
                    : "font-sans text-[13px] text-muted transition-colors hover:text-text"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden shrink-0 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-4 py-2.5 font-heading text-[13px] font-medium text-canvas shadow-[0_0_20px_rgba(160,120,255,0.35)] transition-[filter] duration-300 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan md:inline-flex lg:px-5"
          >
            Get in Touch
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-text lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={menuId}
          className="border-t border-white/10 bg-canvas/95 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-3 font-heading text-base transition-colors hover:bg-white/5 hover:text-text ${
                    isActive ? "text-violet-soft" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-5 py-3 font-heading text-sm font-medium text-canvas"
            >
              Get in Touch
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}