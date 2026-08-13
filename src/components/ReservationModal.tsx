"use client";

import { FormEvent, useEffect, useState } from "react";
import { useReservation } from "./ReservationContext";

export function ReservationModal() {
  const { open, closeReservation } = useReservation();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReservation();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeReservation]);

  if (!open) return null;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close reservation overlay"
        className="absolute inset-0 bg-black/75"
        onClick={closeReservation}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
        className="relative z-10 w-full max-w-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-8 shadow-2xl md:p-10"
      >
        <button
          type="button"
          onClick={closeReservation}
          className="absolute right-5 top-5 text-[var(--cream-muted)] transition hover:text-[var(--gold)]"
          aria-label="Close"
        >
          ✕
        </button>

        <p className="section-label">Event Catering</p>
        <h2
          id="reservation-title"
          className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--cream)] md:text-4xl"
        >
          Book Your Event
        </h2>

        {submitted ? (
          <p className="mt-8 text-[var(--cream-muted)]">
            Thank you — your catering enquiry has been received. We&apos;ll confirm shortly by
            phone or email.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Name*
              </span>
              <input className="field" name="name" required />
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Email*
              </span>
              <input className="field" type="email" name="email" required />
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Phone*
              </span>
              <input className="field" type="tel" name="phone" required />
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Guests*
              </span>
              <select className="field" name="seats" defaultValue="2" required>
                {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n} className="bg-[var(--bg)]">
                    {n === 20 ? "20+ guests" : `${n} ${n === 1 ? "guest" : "guests"}`}
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Date*
              </span>
              <input className="field" type="date" name="date" required />
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Time*
              </span>
              <input className="field" type="time" name="time" required />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Event Details
              </span>
              <textarea className="field min-h-24 resize-y" name="notes" rows={3} />
            </label>
            <div className="sm:col-span-2 pt-2">
              <button type="submit" className="btn-gold w-full sm:w-auto">
                Submit Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
