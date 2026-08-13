"use client";

import { heroPoster, site } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroPoster}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <video
          className="animate-soft-zoom absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-veil absolute inset-0" />
        <div className="grain" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-24 pt-16 md:px-8">
        <div className="max-w-4xl">
          <p className="animate-fade-up section-label">{site.brandLine1}</p>
          <h1 className="animate-fade-up-delay mt-2 font-[family-name:var(--font-display)] text-[clamp(3.5rem,12vw,8rem)] leading-[0.9] tracking-[0.04em] text-[var(--cream)] uppercase">
            {site.brandLine2}
          </h1>
          <p className="animate-fade-up-delay-2 mt-8 max-w-xl font-[family-name:var(--font-display)] text-xl text-[var(--cream-muted)] md:text-2xl">
            {site.tagline}{" "}
            <span className="text-[var(--gold)]">{site.since}</span>
          </p>
          <p className="animate-fade-up-delay-2 mt-4 text-sm tracking-[0.14em] uppercase text-[var(--cream-muted)]">
            Prestwich · Manchester · Takeaway & Catering
          </p>
        </div>

        <div className="animate-fade-up-delay-2 mt-14 flex flex-wrap gap-4">
          <a href="#menus" className="btn-gold">
            View Menu
          </a>
          <a href={site.orderUrl} target="_blank" rel="noreferrer" className="btn-outline">
            Order Online
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[var(--cream-muted)] md:flex">
        <span>Scroll</span>
        <span className="h-10 w-px bg-[var(--gold)]/60" />
      </div>
    </section>
  );
}
