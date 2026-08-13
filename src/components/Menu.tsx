"use client";

import Image from "next/image";
import { useState } from "react";
import { menuCategories, type MenuItem } from "@/data/site";
import { Reveal } from "./Reveal";

function MenuRow({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="group border-b border-[var(--line)] py-6">
      <div className="flex gap-4 md:gap-6">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative h-20 w-20 shrink-0 overflow-hidden md:h-24 md:w-24"
          aria-expanded={open}
          aria-label={`Nutrition info for ${item.name}`}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="96px"
          />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start gap-2">
            {item.badge && (
              <span className="rounded-sm bg-[var(--gold)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#1a140c] uppercase">
                {item.badge}
              </span>
            )}
          </div>

          <div className="mt-1 flex items-baseline gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--cream)] md:text-2xl">
              {item.name}
            </h3>
            <span className="menu-dots hidden sm:block" />
            <p className="shrink-0 font-[family-name:var(--font-display)] text-lg text-[var(--gold)] md:text-xl">
              £{item.price}
            </p>
          </div>

          <p className="mt-1 text-sm text-[var(--cream-muted)]">{item.ingredients}</p>

          {open && (
            <div className="animate-fade-in mt-4 border border-[var(--line)] bg-[var(--bg)]/60 p-4 text-sm text-[var(--cream-muted)]">
              <p className="mb-3 text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Menu Information
              </p>
              <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
                <li>
                  <strong className="text-[var(--cream)]">Calories</strong>{" "}
                  {item.nutrition.calories}
                </li>
                <li>
                  <strong className="text-[var(--cream)]">Total Fat</strong> {item.nutrition.fat}
                </li>
                <li>
                  <strong className="text-[var(--cream)]">Cholesterol</strong>{" "}
                  {item.nutrition.cholesterol}
                </li>
                <li>
                  <strong className="text-[var(--cream)]">Sodium</strong> {item.nutrition.sodium}
                </li>
                <li>
                  <strong className="text-[var(--cream)]">Carbs</strong> {item.nutrition.carbs}
                </li>
                <li>
                  <strong className="text-[var(--cream)]">Protein</strong>{" "}
                  {item.nutrition.protein}
                </li>
              </ul>
              <p className="mt-3 text-xs opacity-70">
                * 2,000 calories a day is used for general nutrition advice, but calorie needs
                vary.
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function Menu() {
  const [active, setActive] = useState(menuCategories[0].id);
  const category = menuCategories.find((c) => c.id === active) ?? menuCategories[0];

  return (
    <section id="menus" className="relative bg-[var(--bg)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="section-label">Our</p>
          <h2 className="section-title mt-2">Menus</h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-6">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`px-2 pb-2 text-sm tracking-[0.18em] uppercase transition ${
                  active === cat.id
                    ? "border-b border-[var(--gold)] text-[var(--gold)]"
                    : "border-b border-transparent text-[var(--cream-muted)] hover:text-[var(--cream)]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mx-auto mt-10 max-w-3xl">
            <h3 className="mb-2 font-[family-name:var(--font-script)] text-3xl text-[var(--gold)]">
              {category.title}
            </h3>
            {category.items.map((item) => (
              <MenuRow key={item.name} item={item} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
