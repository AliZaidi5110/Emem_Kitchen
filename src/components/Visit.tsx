import Image from "next/image";
import { site, visitImage } from "@/data/site";
import { Reveal } from "./Reveal";

export function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden bg-[var(--bg-muted)] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal className="order-2 md:order-1">
          <p className="section-label">Visit Our</p>
          <h2 className="section-title mt-2">Kitchen</h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--cream-muted)] md:text-lg">
            {site.visit.lead}
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-[var(--gold)]">
                {site.hours.lunch.label}
              </h3>
              <p className="mt-2 text-sm text-[var(--cream-muted)]">{site.hours.lunch.days}</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--cream)]">
                {site.hours.lunch.time}
              </p>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-[var(--gold)]">
                {site.hours.dinner.label}
              </h3>
              <p className="mt-2 text-sm text-[var(--cream-muted)]">{site.hours.dinner.days}</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--cream)]">
                {site.hours.dinner.time}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(site.address.full)}`}
              target="_blank"
              rel="noreferrer"
              className="btn-gold inline-flex"
            >
              Get Directions
            </a>
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex"
            >
              Order Online
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-square">
            <Image
              src={visitImage}
              alt="Signature African dishes from Emem's Kitchen"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
