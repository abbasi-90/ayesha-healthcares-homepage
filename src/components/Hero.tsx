import { promise } from "../images";
import { Arrow, Bubbles, CareIcon, PhoneIcon, ReferralIcon } from "./Icons";
import { Reveal, Tilt } from "../hooks";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-40 pt-40 text-white lg:pb-52 lg:pt-52"
      style={{ backgroundImage: "linear-gradient(270deg, #14868a 44.97%, #182954 144.51%)" }}
    >
      {/* decorative vector layers */}
      <Bubbles className="pointer-events-none absolute -right-20 top-10 h-[520px] w-[520px] opacity-70" />
      <Bubbles className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[380px] opacity-50" />
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] w-full"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
      >
        <path
          className="draw-path is-in"
          style={{ ["--len" as string]: 2400 }}
          d="M-20 470C220 380 330 560 560 500S860 250 1080 330 1320 420 1470 250"
          stroke="#fff"
          strokeOpacity=".22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className="draw-path is-in"
          style={{ ["--len" as string]: 2400, animationDelay: ".6s" }}
          d="M-20 520C260 440 380 590 620 540S900 320 1120 390 1330 480 1470 330"
          stroke="#fff"
          strokeOpacity=".12"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 px-6 lg:grid-cols-[47%_1fr] lg:gap-10 lg:px-8">
        <div>
          <p className="lead-in !text-white/80" style={{ animation: "slideFade .9s .1s both" }}>
            Welcome to Ayesha Healthcares
          </p>
          <h1
            className="mt-5 text-[clamp(2.75rem,5.6vw,5rem)] font-bold leading-[1.02] tracking-tight"
            style={{ animation: "slideFade .9s .25s both" }}
          >
            Empowering independence with compassionate care
          </h1>
          <p
            className="mt-7 max-w-[540px] text-lg font-light leading-relaxed text-white/90"
            style={{ animation: "slideFade .9s .4s both" }}
          >
            Person-centered, culturally responsive 245D Home and Community-Based Services for individuals with
            disabilities and older adults.
          </p>
          <div className="mt-10 flex flex-wrap gap-4" style={{ animation: "slideFade .9s .55s both" }}>
            <a href="#services" className="pill pill-white">
              Our Services <Arrow />
            </a>
            <a href="#contact" className="pill pill-ring">
              Contact Us
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]" style={{ animation: "slideFade 1.1s .35s both" }}>
          {/* pulsing halo rings */}
          {[0, 1.6].map((d) => (
            <span
              key={d}
              className="pointer-events-none absolute inset-0 rounded-[20px] border-2 border-white/60"
              style={{ animation: `ringPulse 4.5s ${d}s ease-out infinite` }}
            />
          ))}
          <Tilt max={7}>
            <div className="relative overflow-hidden rounded-[20px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-8 ring-white/15">
              <img
                src={promise}
                alt="Ayesha Healthcares caregiver helping a senior woman at home"
                className="block aspect-[535/549] w-full object-cover"
              />
            </div>
            <div
              className="float-y absolute -bottom-7 -left-4 max-w-[250px] rounded-[20px] bg-white p-5 text-primary shadow-[0_24px_50px_-18px_rgba(0,0,0,0.5)] sm:-left-10"
              style={{ transform: "translateZ(50px)" }}
            >
              <p className="font-display text-sm font-medium uppercase tracking-[0.12em] text-secondary">Licensed support</p>
              <p className="mt-1 font-display text-2xl font-bold leading-tight">245D Home &amp; Community-Based Services</p>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}

const cards = [
  {
    icon: <CareIcon />,
    lead: "Support for individuals with disabilities and older adults",
    cta: "Learn More",
    href: "#about",
  },
  {
    icon: <ReferralIcon />,
    lead: "Ready to begin? Submit a referral to our team",
    cta: "Make a Referral",
    href: "#contact",
  },
  {
    icon: <PhoneIcon />,
    lead: "Talk with us Mon – Fri, 9am – 5pm",
    cta: "(651) 780-7744",
    href: "tel:6517807744",
  },
];

export function QuickCards() {
  return (
    <section className="relative z-10 -mt-28 px-6 lg:-mt-32 lg:px-8">
      <ul className="mx-auto grid max-w-[1180px] gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal as="li" key={c.cta} delay={i * 120} className="list-none">
            <a
              href={c.href}
              className="group flex h-full flex-col items-center rounded-[20px] bg-white p-8 pb-9 text-center shadow-[0_30px_60px_-28px_rgba(24,41,84,0.45)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-26px_rgba(24,41,84,0.55)]"
            >
              <div className="h-[110px] w-[110px] [&>svg]:h-full [&>svg]:w-full">{c.icon}</div>
              <p className="mt-4 min-h-[3.75rem] font-display text-[1.45rem] leading-[1.25] text-ink">{c.lead}</p>
              <span className="pill pill-primary mt-5 !px-7 !py-3.5 group-hover:!bg-accent">
                {c.cta} <Arrow />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
