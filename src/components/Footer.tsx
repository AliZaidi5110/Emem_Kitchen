import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-[family-name:var(--font-script)] text-3xl text-[var(--gold)]">
            {site.brandLine1}
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-xl tracking-[0.16em] uppercase">
            {site.brandLine2}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--cream-muted)]">
            Authentic African & Afro-Caribbean takeaway and catering in Prestwich, Manchester —
            homemade flavours, generous portions, made with care.
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] uppercase text-[var(--gold)]">Overview</h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--cream-muted)]">
            <li>
              <a href="#home" className="hover:text-[var(--cream)]">
                Home
              </a>
            </li>
            <li>
              <a href="#menus" className="hover:text-[var(--cream)]">
                Food Menus
              </a>
            </li>
            <li>
              <a href="#story" className="hover:text-[var(--cream)]">
                About Us
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-[var(--cream)]">
                Gallery
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] uppercase text-[var(--gold)]">Contact Info</h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--cream-muted)]">
            <li>
              <a href={site.phoneHref} className="hover:text-[var(--cream)]">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[var(--cream)]">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.2em] uppercase text-[var(--gold)]">Location</h3>
          <p className="mt-4 text-sm leading-relaxed text-[var(--cream-muted)]">
            {site.address.line1}
            <br />
            {site.address.line2}, {site.address.city}
            <br />
            {site.address.country}
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-xs tracking-[0.14em] uppercase text-[var(--cream-muted)]">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} className="hover:text-[var(--gold)]">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-[var(--cream-muted)] md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#story" className="hover:text-[var(--cream)]">
              About Us
            </a>
            <a href="#menus" className="hover:text-[var(--cream)]">
              Menu
            </a>
            <a href="#contact" className="hover:text-[var(--cream)]">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
