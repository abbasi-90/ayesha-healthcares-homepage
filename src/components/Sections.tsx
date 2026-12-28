import { basicSupport, heroCare, heroStrong, iconClient, iconCulture, iconSchedule, iconStaff, intensiveSupport, whoWeAre } from "../images";
import { useEffect, useState } from "react";
import { Counter, Reveal, Tilt, useParallax } from "../hooks";
import { Arrow, Bubbles, Clock, Globe, Mail, MapPin, Phone } from "./Icons";

/* ------------------------------------------------------------------ */
/* Mission statement                                                   */
/* ------------------------------------------------------------------ */
const promises = [
  "Compassion in every interaction",
  "Quality care you can trust",
  "Services tailored to your unique needs",
];

export function Mission() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-28 lg:px-8 lg:pb-32 lg:pt-36">
      <div className="mx-auto max-w-[1000px] text-center">
        <Reveal>
          <p className="lead-in">Our Promise</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal leading-[1.4] text-primary" style={{ fontFamily: "var(--font-body)" }}>
            At Ayesha Healthcares, we are dedicated to supporting individuals with disabilities and older adults in
            living as independently as possible in their homes and communities.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-[780px] text-lg font-light leading-relaxed text-ink/80">
            Our services are person-centered, culturally responsive, and designed to promote health, safety, and
            independence. With a caring team and years of experience in providing 245D Home and Community-Based Services
            (HCBS), we strive to make every client feel valued, respected, and supported.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {promises.map((p, i) => (
            <Reveal as="li" key={p} delay={i * 130} className="list-none">
              <div className="flex h-full items-center gap-4 rounded-[20px] bg-tint-blue p-6 text-left transition-transform duration-500 hover:-translate-y-1.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.500 4.500 4.500L19 7.500" />
                  </svg>
                </span>
                <span className="font-display text-[1.4rem] font-medium leading-tight text-primary">{p}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Spotlight – Who We Are                                              */
/* ------------------------------------------------------------------ */
export function Spotlight() {
  return (
    <section id="about" className="relative overflow-hidden bg-tint-blue py-24 lg:py-32">
      <Bubbles className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px]" color="#14868a" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <div>
          <Reveal>
            <p className="lead-in">About Us</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.05] text-primary">Who We Are</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-[560px] text-lg font-light leading-relaxed text-ink/85">
              Ayesha Healthcares was founded with a single mission — to provide respectful, high-quality care that
              empowers our clients to live their best lives. We understand that every individual is unique, which is why
              we tailor our services to meet the needs and goals of each person we serve.
            </p>
            <p className="mt-5 max-w-[560px] text-lg font-light leading-relaxed text-ink/85">
              Our team of trained, compassionate staff ensures that every service is delivered with dignity, cultural
              awareness, and professionalism.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <a href="#contact" className="pill pill-primary mt-9">
              Read More <Arrow />
            </a>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="relative">
            <div className="absolute -bottom-6 -right-6 h-full w-full rounded-[20px] bg-secondary/20 sm:-bottom-8 sm:-right-8" />
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-[20px] border-2 border-accent/50 sm:-left-8 sm:-top-8" />
            <Tilt max={5}>
              <div className="zoom-img relative overflow-hidden rounded-[20px] shadow-[0_34px_60px_-30px_rgba(24,41,84,0.55)]">
                <img src={whoWeAre} alt="Ayesha Healthcares caregiver supporting a client at home" className="block w-full" />
              </div>
            </Tilt>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Impact / counters                                                   */
/* ------------------------------------------------------------------ */
const stats = [
  { to: 100, suffix: "%", color: "#427136", label: "of our team members are trained and background-checked" },
  { to: 2, suffix: "", color: "#14868a", label: "levels of 245D support: Basic and Intensive" },
  { to: 7, suffix: "", color: "#182954", label: "days a week reachable: Mon – Fri, plus weekends by appointment" },
];

export function Impact() {
  return (
    <section className="relative overflow-hidden px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1100px] text-center">
        <Reveal>
          <p className="lead-in">Our commitment in action</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mx-auto mt-5 max-w-[920px] text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal leading-[1.4] text-primary" style={{ fontFamily: "var(--font-body)" }}>
            Together, we’re creating more independent lives through person-centered, culturally responsive, compassionate care
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 150}>
              <div
                className="font-display text-[clamp(5rem,7.5vw,6.25rem)] font-bold leading-none"
                style={{ color: s.color }}
              >
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="mx-auto mt-4 h-[3px] w-14 rounded-full" style={{ background: s.color }} />
              <p className="mx-auto mt-5 max-w-[250px] text-base font-light leading-relaxed text-ink/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="mt-16 flex flex-wrap justify-center gap-4">
          <a href="#services" className="pill pill-primary">
            Explore Our Services <Arrow />
          </a>
          <a href="#contact" className="pill pill-ring pill-ring-dark">
            Make a Referral
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax image band – 245D HCBS                                     */
/* ------------------------------------------------------------------ */
export function Band() {
  const bg = useParallax(0.16);
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-tint-blue py-24 lg:min-h-[760px]">
      <div ref={bg} className="absolute inset-x-0 -top-[12%] h-[124%] will-change-transform">
        <img src={heroCare} alt="" className="h-full w-full object-cover object-[70%_center]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/10 to-transparent lg:from-transparent" />
      <div className="relative mx-auto w-full max-w-[1320px] px-6 lg:px-8">
        <Reveal>
          <div className="max-w-[560px] rounded-[20px] bg-white/95 p-8 shadow-[0_40px_70px_-30px_rgba(24,41,84,0.5)] backdrop-blur sm:p-12">
            <p className="lead-in">Home and Community Based Services (245D)</p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] text-primary">
              Comprehensive support to help you live independently
            </h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-ink/85">
              Ayesha Healthcares offers both Basic Support Services and Intensive Support Services to help clients achieve
              their highest level of independence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="pill pill-green">
                Get Started <Arrow />
              </a>
              <a href="#services" className="pill pill-ring pill-ring-dark">
                Learn More
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services tabs                                                       */
/* ------------------------------------------------------------------ */
const services = [
  {
    img: basicSupport,
    title: "Basic Support Services",
    text: "These services provide the help you need to remain safely and comfortably in your home or community…",
  },
  {
    img: intensiveSupport,
    title: "Intensive Support Services",
    text: "These services are designed for individuals who need more comprehensive, skill-based support…",
  },
];

const why = [
  { icon: iconClient, title: "Client-Centered Approach", text: "We focus on your goals, preferences, and independence." },
  { icon: iconSchedule, title: "Flexible Scheduling", text: "Services tailored to your lifestyle and availability." },
  { icon: iconStaff, title: "Qualified Staff", text: "All team members are trained, background-checked, and committed to excellence." },
  { icon: iconCulture, title: "Culturally Responsive Care", text: "We respect and value your cultural background and language needs." },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-tint-green/70 py-24 lg:py-32">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <p className="lead-in">Home and Community Based Services (245D)</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.05] text-primary">Our Services</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-[720px] text-lg font-light leading-relaxed text-ink/80">
              Ayesha Healthcares offers both Basic Support Services and Intensive Support Services to help clients
              achieve their highest level of independence.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="article" key={s.title} delay={i * 140} className="group">
              <div className="zoom-img overflow-hidden rounded-[20px] shadow-[0_30px_50px_-30px_rgba(24,41,84,0.55)]">
                <img src={s.img} alt={s.title} className="block aspect-[515/228] w-full object-cover" />
              </div>
              <h3 className="mt-7 text-[2rem] font-bold leading-[1.3] text-primary transition-colors duration-300 group-hover:text-secondary">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[480px] text-base font-light leading-relaxed text-ink/80">{s.text}</p>
              <a href="#contact" className="text-link mt-5">
                Read More <Arrow />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a href="#contact" className="pill pill-primary">
            Start Your Referral <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <p className="lead-in">The Ayesha difference</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.05] text-primary">
              Why Choose Ayesha Healthcares?
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w, i) => (
            <Reveal key={w.title} delay={i * 110}>
              <div className="group h-full rounded-[20px] bg-white p-8 text-center shadow-[0_24px_40px_-30px_rgba(24,41,84,0.5)] transition-all duration-500 hover:-translate-y-2">
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-tint-blue transition-colors duration-500 group-hover:bg-tint-green">
                  <img src={w.icon} alt="" className="max-h-12 max-w-[56px] object-contain transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="mt-6 text-[1.6rem] font-bold leading-tight text-primary">{w.title}</h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-ink/80">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a href="#contact" className="pill pill-primary">
            Start Your Referral <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Promise slider on parallax image                                    */
/* ------------------------------------------------------------------ */
const slides = [
  {
    title: "Compassion in every interaction",
    text: "Our team of trained, compassionate staff ensures that every service is delivered with dignity, cultural awareness, and professionalism.",
  },
  {
    title: "Quality care you can trust",
    text: "All team members are trained, background-checked, and committed to excellence.",
  },
  {
    title: "Services tailored to your unique needs",
    text: "Every individual is unique, which is why we tailor our services to meet the needs and goals of each person we serve.",
  },
];

export function PromiseSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const bg = useParallax(0.2);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [paused]);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <section
      className="relative flex items-center overflow-hidden py-28 text-white lg:py-44"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={bg} className="absolute inset-x-0 -top-[15%] h-[130%] will-change-transform">
        <img src={heroStrong} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/85" />

      <div className="relative mx-auto w-full max-w-[1000px] px-6 text-center lg:px-8">
        <Reveal>
          <p className="lead-in !text-white/80">Strong &amp; Compassionate</p>
          <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,3.75rem)] font-bold leading-[1.08]">
            Caring, Trusted, and Customized — Because Your Independence Matters Most
          </h2>
        </Reveal>

        <Reveal delay={150}>
          <div className="mx-auto mt-14 min-h-[270px] max-w-[820px] rounded-[20px] bg-white/10 p-8 text-left shadow-2xl ring-1 ring-white/25 backdrop-blur-md sm:p-12 sm:text-center">
            <div key={i} style={{ animation: "slideFade .7s both" }}>
              <svg className="mx-auto hidden h-8 w-8 text-white/70 sm:block" viewBox="0 0 32 24" fill="currentColor" aria-hidden>
                <path d="M0 24V13.500C0 6 4 1.500 11 0l1.500 3C8.500 4.500 7 7 7 10h5v14H0Zm18 0V13.500C18 6 22 1.500 29 0l1.500 3c-4 1.500-5.500 4-5.500 7h5v14H18Z" />
              </svg>
              <p className="mt-5 text-[clamp(1.35rem,2.6vw,2rem)] font-light leading-[1.4]">{slides[i].text}</p>
              <p className="mt-6 font-display text-xl font-bold tracking-wide">{slides[i].title}</p>
              <p className="font-display text-base text-white/70">Our Promise</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button onClick={() => go(-1)} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full border-2 border-white/60 transition hover:bg-white hover:text-primary">
            <Arrow className="rotate-180 !transition-none" />
          </button>
          <div className="flex gap-2.5">
            {slides.map((_, n) => (
              <button
                key={n}
                aria-label={`Slide ${n + 1}`}
                onClick={() => setI(n)}
                className={`h-3 rounded-full transition-all duration-500 ${n === i ? "w-9 bg-white" : "w-3 bg-white/45"}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full border-2 border-white/60 transition hover:bg-white hover:text-primary">
            <Arrow className="!transition-none" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact / referral CTA                                              */
/* ------------------------------------------------------------------ */
const details = [
  { icon: <Phone />, label: "Phone", lines: [["(651) 780-7744", "tel:6517807744"], ["(651) 846-7150", "tel:6518467150"]] },
  { icon: <Mail />, label: "Email", lines: [["info@ayeshahealthcares.com", "mailto:info@ayeshahealthcares.com"]] },
  { icon: <MapPin />, label: "Address", lines: [["8609 Lyndale Ave S, Suite 213F, Bloomington, MN 55420", ""]] },
  { icon: <Clock />, label: "Business Hours", lines: [["Mon – Fri: 9am – 5pm", ""], ["Sat & Sun: By appointment", ""]] },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="lead-in">Make a difference in someone’s day</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.05] text-primary">
              We’d love to hear from you!
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-[520px] text-lg font-light leading-relaxed text-ink/85">
              Reach out today to learn how we can support you or your loved ones.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-9 flex flex-wrap gap-4">
            <a href="mailto:info@ayeshahealthcares.com" className="pill pill-green">
              Contact Us <Arrow />
            </a>
            <a href="tel:6517807744" className="pill pill-ring pill-ring-dark">
              Call Now
            </a>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="relative overflow-hidden rounded-[20px] bg-primary p-8 text-white shadow-[0_40px_70px_-30px_rgba(24,41,84,0.7)] sm:p-12">
            <Bubbles className="pointer-events-none absolute -right-16 -top-16 h-72 w-72" />
            <div className="relative grid gap-8 sm:grid-cols-2">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/25">{d.icon}</span>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-medium tracking-wide text-white/65">{d.label}</p>
                    {d.lines.map(([t, h]) =>
                      h ? (
                        <a key={t} href={h} className="block break-words text-[15px] leading-relaxed transition-colors hover:text-[#9bd48a]">
                          {t}
                        </a>
                      ) : (
                        <p key={t} className="text-[15px] leading-relaxed">
                          {t}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              ))}
              <div className="flex gap-4 sm:col-span-2">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 ring-1 ring-white/25">
                  <Globe />
                </span>
                <div>
                  <p className="font-display text-lg font-medium tracking-wide text-white/65">Website</p>
                  <a href="https://ayeshahealthcares.com" className="text-[15px] hover:text-[#9bd48a]">
                    ayeshahealthcares.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
