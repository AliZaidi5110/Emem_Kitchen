import Image from "next/image";
import { site, storyImage } from "@/data/site";
import { Reveal } from "./Reveal";

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-[var(--bg)] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={storyImage}
              alt="Chef preparing African dishes at Emem's Kitchen"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="section-label">Discover</p>
          <h2 className="section-title mt-2">Our Story</h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--cream-muted)] md:text-lg">
            {site.story.lead}
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--cream-muted)] md:text-lg">
            {site.story.body}
          </p>
          <p className="mt-6 text-sm tracking-[0.12em] uppercase text-[var(--gold)]">
            Rated {site.rating} · {site.reviewCount} reviews
          </p>
          <a href="#visit" className="btn-outline mt-8 inline-flex">
            Learn More
          </a>
        </Reveal>
      </div>
    </section>
  );
}
