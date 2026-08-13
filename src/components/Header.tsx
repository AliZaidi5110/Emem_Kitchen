"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useReservation } from "./ReservationContext";

const nav = [
  { label: "Home", href: "#home" },
  { label: "Menus", href: "#menus" },
  { label: "Our Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const { openReservation } = useReservation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className="relative z-50 border-b border-white/10 bg-black/40 text-[11px] tracking-[0.12em] text-[var(--cream-muted)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2.5 md:px-8">
          <p>{site.address.full}</p>
          <a href={site.phoneHref} className="hover:text-[var(--gold)]">
            {site.phone}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[var(--bg)]/95 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <a href="#home" className="group relative z-10">
            <span className="font-[family-name:var(--font-script)] text-2xl text-[var(--gold)] md:text-[1.65rem]">
              {site.brandLine1}
            </span>
            <span className="ml-2 font-[family-name:var(--font-display)] text-lg tracking-[0.2em] uppercase text-[var(--cream)]">
              {site.brandLine2}
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] tracking-[0.18em] uppercase text-[var(--cream-muted)] transition hover:text-[var(--gold)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={openReservation} className="btn-gold hidden sm:inline-flex">
              Book Catering
            </button>
            <button
              type="button"
              className="relative z-10 flex h-10 w-10 items-center justify-center border border-white/20 text-[var(--cream)] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <div className="flex w-5 flex-col gap-1.5">
                <span
                  className={`h-px bg-current transition ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
                />
                <span className={`h-px bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
                <span
                  className={`h-px bg-current transition ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="animate-fade-in fixed inset-0 z-40 bg-[var(--bg)]/98 px-8 pt-28 lg:hidden">
          <nav className="flex flex-col gap-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-display)] text-3xl text-[var(--cream)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn-gold mt-4 w-fit"
              onClick={() => {
                setMenuOpen(false);
                openReservation();
              }}
            >
              Book Catering
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
