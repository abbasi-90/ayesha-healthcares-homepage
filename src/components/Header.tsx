import { logo, logoAlt } from "../images";
import { useEffect, useState } from "react";
import { Arrow } from "./Icons";

const nav = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Basic Support Services", href: "#services" },
      { label: "Intensive Support Services", href: "#services" },
      { label: "Why Choose Us", href: "#why" },
    ],
  },
  { label: "Referral", href: "#contact" },
  { label: "Contact Us", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const light = !scrolled && !open;

  return (
    <header
      id="header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white shadow-[0_8px_30px_-12px_rgba(24,41,84,0.25)]" : "bg-transparent"
      }`}
    >
      {/* utility bar */}
      <div
        className={`hidden overflow-hidden transition-all duration-500 lg:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-end gap-8 px-8 pt-3 text-[13px] text-white/90">
          <span>Mon – Fri: 9am – 5pm · Sat &amp; Sun: By appointment</span>
          <a href="mailto:info@ayeshahealthcares.com" className="hover:underline">
            info@ayeshahealthcares.com
          </a>
          <a href="tel:6517807744" className="font-semibold hover:underline">
            (651) 780-7744
          </a>
        </div>
      </div>

      <div
        className={`mx-auto flex max-w-[1320px] items-center justify-between px-6 transition-all duration-500 lg:px-8 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <a href="#top" aria-label="Ayesha Healthcares home" className="relative block">
          <img
            src={light ? logo : logoAlt}
            alt="Ayesha Healthcares"
            className={`w-auto transition-all duration-500 ${scrolled ? "h-12 lg:h-14" : "h-14 lg:h-[68px]"}`}
          />
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <a
                href={item.href}
                className={`nav-link inline-flex items-center gap-1 ${light ? "text-white" : "text-primary"}`}
              >
                {item.label}
                {item.children && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="transition-transform group-hover:rotate-180">
                    <path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                )}
              </a>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-3 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="overflow-hidden rounded-[20px] bg-white p-3 shadow-[0_24px_50px_-16px_rgba(24,41,84,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a
                          href={c.href}

                          className="block rounded-xl px-4 py-3 font-display text-[17px] text-primary transition-colors hover:bg-tint-blue hover:text-secondary"
                        >
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <a href="#contact" className={`pill ${light ? "pill-white" : "pill-green"} !py-3.5`}>
            Get Started <Arrow />
          </a>
        </nav>

        {/* burger */}
        <button
          className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[2.5px] w-7 rounded-full transition-all duration-300 ${
                light ? "bg-white" : "bg-primary"
              } ${open ? (i === 0 ? "translate-y-[8.5px] rotate-45" : i === 1 ? "opacity-0" : "-translate-y-[8.5px] -rotate-45") : ""}`}
            />
          ))}
        </button>
      </div>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-white px-8 pb-10 pt-28 transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {nav.map((n, i) => (
            <li
              key={n.label}
              style={{ transitionDelay: open ? `${i * 70}ms` : "0ms" }}
              className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
            >
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="block border-b border-primary/10 py-4 font-display text-3xl text-primary"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="tel:6517807744" onClick={() => setOpen(false)} className="pill pill-green mt-auto justify-center">
          Call (651) 780-7744
        </a>
      </div>
    </header>
  );
}
