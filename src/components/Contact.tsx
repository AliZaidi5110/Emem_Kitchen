"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative bg-[var(--bg-muted)] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-2 md:px-8">
        <Reveal>
          <p className="section-label">Get</p>
          <h2 className="section-title mt-2">In touch</h2>
          {sent ? (
            <p className="mt-8 max-w-md text-[var(--cream-muted)]">
              Thanks for reaching out — we&apos;ll get back to you soon.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-10 max-w-md space-y-6">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input className="field" name="name" placeholder="Your name" required />
              </label>
              <label className="block">
                <span className="sr-only">Your email</span>
                <input
                  className="field"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                />
              </label>
              <label className="block">
                <span className="sr-only">Your message</span>
                <textarea
                  className="field min-h-28 resize-y"
                  name="message"
                  placeholder="Your message (optional)"
                  rows={4}
                />
              </label>
              <button type="submit" className="btn-gold">
                Send Message
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={120}>
          <p className="section-label">Our</p>
          <h2 className="section-title mt-2">Location</h2>
          <p className="mt-6 text-base leading-relaxed text-[var(--cream-muted)] md:text-lg">
            {site.address.line1}
            <br />
            {site.address.line2}, {site.address.city}
            <br />
            {site.address.country}
          </p>
          <a
            href={site.phoneHref}
            className="mt-6 block font-[family-name:var(--font-display)] text-2xl text-[var(--gold)] md:text-3xl"
          >
            {site.phone}
          </a>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block text-[var(--cream-muted)] hover:text-[var(--cream)]"
          >
            Order online · paywitholivia.com
          </a>

          <div className="relative mt-10 aspect-[16/10] overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
            <iframe
              title="Emem's Kitchen map"
              className="h-full w-full grayscale invert-[0.88] contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                site.address.full,
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
