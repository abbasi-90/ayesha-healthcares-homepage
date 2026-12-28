import { logo } from "../images";
import { Arrow } from "./Icons";

const links = [
  { l: "Home", h: "#top" },
  { l: "About Us", h: "#about" },
  { l: "Services", h: "#services" },
  { l: "Referral", h: "#contact" },
  { l: "Contact Us", h: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-white">
      {/* big soft arcs, echoing the hero curves */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 520" preserveAspectRatio="none" fill="none" aria-hidden>
        <path d="M-20 420C260 300 420 520 700 430S1120 250 1470 380" stroke="#fff" strokeOpacity=".07" strokeWidth="2" />
        <path d="M-20 470C300 360 440 560 740 480S1140 310 1470 430" stroke="#fff" strokeOpacity=".05" strokeWidth="2" />
      </svg>

      <div className="relative mx-auto max-w-[1320px] px-6 pb-8 pt-20 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.8fr_1fr_1.4fr]">
          <div>
            <img src={logo} alt="Ayesha Healthcares" className="h-20 w-auto" />
            <p className="mt-6 max-w-[320px] text-[15px] font-light leading-relaxed text-white/80">
              Respectful, high-quality 245D Home and Community-Based Services that empower our clients to live their best lives.
            </p>
            <a href="#contact" className="pill pill-white mt-7 !py-3.5">
              Make a Referral <Arrow />
            </a>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold">More Links</h3>
            <ul className="mt-5 space-y-3">
              {links.map((x) => (
                <li key={x.l}>
                  <a href={x.h} className="group inline-flex items-center gap-2 text-[15px] text-white/85 transition-colors hover:text-white">
                    <span className="h-[2px] w-3 bg-[#9bd48a] transition-all duration-300 group-hover:w-6" />
                    {x.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold">Business Hours</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-white/85">
              <li>Mon – Fri: 9am – 5pm</li>
              <li>Sat &amp; Sun: By appointment</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold">Contact Us</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-white/85">
              <li>
                <a href="tel:6517807744" className="hover:text-white">(651) 780-7744</a>
              </li>
              <li>
                <a href="tel:6518467150" className="hover:text-white">(651) 846-7150</a>
              </li>
              <li>
                <a href="mailto:info@ayeshahealthcares.com" className="break-words hover:text-white">info@ayeshahealthcares.com</a>
              </li>
              <li>
                <a href="https://ayeshahealthcares.com" className="hover:text-white">ayeshahealthcares.com</a>
              </li>
              <li className="leading-relaxed">8609 Lyndale Ave S, Suite 213F, Bloomington, MN 55420</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-sm text-white/70 sm:flex-row">
          <p>© Copyright 2025 Ayesha Healthcares. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-2 font-display text-base font-bold tracking-wide text-white hover:text-[#9bd48a]">
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/40">
              <Arrow className="-rotate-90" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
