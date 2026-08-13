import Image from "next/image";
import { galleryImages } from "@/data/site";
import { Reveal } from "./Reveal";

export function Gallery() {
  return (
    <section id="gallery" className="relative bg-[var(--bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-label">Our</p>
          <h2 className="section-title mt-2">Gallery</h2>
          <p className="mt-5 text-[var(--cream-muted)]">
            Jollof, stews, grills, and celebration spreads — a taste of the dishes that keep
            Prestwich coming back.
          </p>
        </Reveal>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((image, i) => (
            <Reveal key={image.src} delay={i * 60} className="mb-4 break-inside-avoid">
              <div className="group relative overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={800}
                  height={i % 2 === 0 ? 1000 : 700}
                  className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/25" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
