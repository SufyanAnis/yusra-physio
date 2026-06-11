import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Home,
  Quote,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Reveal } from "@/components/Reveal";
import { CtaButton } from "@/components/CtaButton";
import {
  services,
  credentials,
  steps,
  testimonials,
  aboutCredentials,
  skills,
  images,
} from "@/lib/content";
import { site } from "@/lib/config";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <span id="top" />

      <main>
        {/* ============================ HERO ============================ */}
        <section className="section relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sage-soft blur-[90px]"
          />
          <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.04fr_0.96fr] lg:py-24">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-clay" /> Home-Visit Physiotherapy · Dubai
              </span>
              <h1 className="h-display mt-5 text-4xl sm:text-5xl lg:text-6xl">
                Expert physiotherapy,
                <br />
                <span className="text-pine">in the comfort of home.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">
                Personalised, evidence-based rehabilitation for back, joint,
                sports and post-surgery recovery — delivered by a DHA-licensed
                manual therapist who comes to you. No travel, no waiting rooms.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <CtaButton size="lg">Book on WhatsApp</CtaButton>
                <a
                  href="#how"
                  className="group inline-flex items-center gap-2 rounded-full border border-pine/20 px-6 py-4 text-base font-semibold text-pine transition-colors hover:border-pine hover:bg-sage-soft"
                >
                  How it works
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                {[
                  ["5+ yrs", "Clinical experience"],
                  ["Masters", "Orthopedic Manual Therapy"],
                  ["At home", "Across Dubai"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="font-serif text-2xl font-medium text-pine-dark">
                      {n}
                    </dt>
                    <dd className="text-sm text-muted">{l}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120} className="relative">
              <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-2.5 shadow-lift">
                <Image
                  src={images.hero.src}
                  alt={images.hero.alt}
                  width={920}
                  height={760}
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="h-[300px] w-full rounded-[20px] object-cover sm:h-[440px]"
                />
              </div>
              {/* Floating credential card */}
              <div className="absolute -bottom-5 left-4 hidden rounded-2xl border border-line bg-surface/95 px-5 py-4 shadow-card backdrop-blur sm:block">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-pine text-cream">
                    <Home className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Treated at home
                    </p>
                    <p className="text-xs text-muted">No travel · No waiting rooms</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ====================== TRUST BADGES STRIP ====================== */}
        <section className="section border-y border-line bg-cream">
          <div className="container-x py-7">
            <Reveal>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {credentials.map((c) => (
                  <li key={c.abbr} className="flex items-center gap-3">
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-sage-soft text-pine">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-serif text-lg font-medium leading-none text-ink">
                        {c.abbr}
                      </span>
                      <span className="mt-1 block text-xs leading-tight text-muted">
                        {c.label}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ========================= SERVICES ========================= */}
        <section id="services" className="section">
          <div className="container-x py-20 lg:py-28">
            <Reveal className="mx-auto max-w-prose text-center">
              <span className="eyebrow justify-center">What I treat</span>
              <h2 className="h-display mt-4 text-3xl sm:text-4xl">
                Specialised physiotherapy, tailored to you
              </h2>
              <p className="mt-4 text-lg text-muted">
                Every plan is assessed, treated and progressed by a
                Masters-qualified manual therapist — built around your goals, not
                a template.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 80}>
                  <a
                    href="#book"
                    className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-pine/30 hover:shadow-card"
                  >
                    <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-sage-soft text-pine transition-colors duration-300 group-hover:bg-pine group-hover:text-cream">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[0.95rem] text-muted">
                      {s.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-pine">
                      Book this
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= HOW IT WORKS ======================= */}
        <section id="how" className="section border-y border-line bg-cream">
          <div className="container-x py-20 lg:py-28">
            <Reveal className="mx-auto max-w-prose text-center">
              <span className="eyebrow justify-center">How it works</span>
              <h2 className="h-display mt-4 text-3xl sm:text-4xl">
                Simple, personal, and entirely at home
              </h2>
              <p className="mt-4 text-lg text-muted">
                From first message to lasting results — four clear steps, no
                clinics or queues.
              </p>
            </Reveal>

            <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div
                aria-hidden
                className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block"
              />
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 90} className="relative text-center">
                  <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-line bg-bone text-pine">
                    <s.icon className="h-6 w-6" />
                    <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-clay text-xs font-semibold text-cream">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                    {s.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-[0.95rem] text-muted">
                    {s.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ========================== ABOUT ========================== */}
        <section id="about" className="section">
          <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <Reveal className="relative order-2 lg:order-1">
              <div className="overflow-hidden rounded-[28px] border border-line shadow-card">
                <Image
                  src={images.about.src}
                  alt={images.about.alt}
                  width={1000}
                  height={780}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-[360px] w-full object-cover sm:h-[460px]"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 rounded-2xl bg-pine px-6 py-4 text-cream shadow-lift">
                <p className="font-serif text-3xl font-medium leading-none">5+</p>
                <p className="mt-1 text-xs text-cream/80">years of care</p>
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2">
              <span className="eyebrow">About Dr. Yusra</span>
              <h2 className="h-display mt-4 text-3xl sm:text-4xl">
                Patient-centred care, rooted in empathy
              </h2>
              <p className="mt-5 text-lg text-muted">
                I deliver personalised care to people with orthopedic conditions
                — from athletes and post-operative patients to those living with
                chronic pain. I assess thoroughly, set clear goals, and reassess
                progress regularly to optimise your recovery.
              </p>

              <ul className="mt-7 space-y-3">
                {aboutCredentials.map((c) => (
                  <li key={c.text} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-lg bg-sage-soft text-pine">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <span className="text-[0.97rem] text-ink">{c.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line bg-cream px-3.5 py-1.5 text-xs font-medium text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ======================= TESTIMONIALS ======================= */}
        <section id="reviews" className="section border-y border-line bg-cream">
          <div className="container-x py-20 lg:py-28">
            <Reveal className="mx-auto max-w-prose text-center">
              <span className="eyebrow justify-center">Patient results</span>
              <h2 className="h-display mt-4 text-3xl sm:text-4xl">
                Trusted by patients across Dubai
              </h2>
              <p className="mt-4 text-lg text-muted">
                Real recovery, in real homes. Here&apos;s what patients say about
                working together.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal key={t.name} delay={(i % 3) * 90}>
                  <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 shadow-card">
                    <Quote className="h-7 w-7 text-clay" aria-hidden />
                    <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-ink">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-pine font-serif text-base font-medium text-cream">
                        {t.name.replace(/[^A-Za-z]/g, "").slice(0, 1)}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-ink">
                          {t.name}
                        </span>
                        <span className="block text-xs text-muted">{t.detail}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ========================= CTA BAND ========================= */}
        <section className="section">
          <div className="container-x py-20 lg:py-24">
            <Reveal>
              <div className="relative overflow-hidden rounded-[32px] bg-pine px-6 py-16 text-center sm:px-12">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-pine-600/40 blur-3xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-clay/20 blur-3xl"
                />
                <div className="relative mx-auto max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-eyebrow text-cream/90">
                    <Sparkles className="h-3.5 w-3.5" /> Start feeling better
                  </span>
                  <h2 className="h-display mt-5 text-3xl text-cream sm:text-4xl">
                    Your recovery can begin this week
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-lg text-cream/80">
                    Book a home visit or consultation today — I confirm every
                    appointment personally over WhatsApp.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <CtaButton variant="onDark" size="lg">
                      Message me on WhatsApp
                    </CtaButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================== BOOKING ========================== */}
        <section id="book" className="section border-t border-line bg-cream">
          <div className="container-x py-20 lg:py-28">
            <Booking />
          </div>
        </section>

        {/* ============================ FAQ ============================ */}
        <section id="faq" className="section">
          <div className="container-x py-20 lg:py-28">
            <Reveal className="mx-auto max-w-prose text-center">
              <span className="eyebrow justify-center">Good to know</span>
              <h2 className="h-display mt-4 text-3xl sm:text-4xl">
                Frequently asked questions
              </h2>
            </Reveal>
            <div className="mt-12">
              <Faq />
            </div>
          </div>
        </section>
      </main>

      {/* =========================== FOOTER =========================== */}
      <footer className="section bg-pine-deep text-cream/70">
        <div className="container-x py-14">
          <div className="flex flex-col justify-between gap-10 sm:flex-row">
            <div className="max-w-xs">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-cream font-serif text-lg font-semibold text-pine">
                  YA
                </span>
                <span className="font-serif text-lg font-medium text-cream">
                  {site.name}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-cream/60">
                DHA-licensed home-visit physiotherapy across Dubai. Personalised,
                evidence-based care — wherever you are.
              </p>
            </div>

            <div className="flex gap-14">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-cream/50">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    ["Services", "#services"],
                    ["How it works", "#how"],
                    ["Reviews", "#reviews"],
                    ["Book", "#book"],
                  ].map(([l, h]) => (
                    <li key={h}>
                      <a href={h} className="text-cream/70 transition-colors hover:text-cream">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-cream/50">
                  Connect
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <CtaButton variant="onDark" size="md" className="!bg-cream/10 !text-cream hover:!bg-cream/20">
                      WhatsApp
                    </CtaButton>
                  </li>
                  <li>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-cream"
                    >
                      <Linkedin className="h-4 w-4" /> LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {site.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5" /> DHA Licensed · CPD Certified
            </span>
            <span>© {new Date().getFullYear()} {site.name}</span>
          </div>
        </div>
      </footer>

      <MobileCtaBar />
    </>
  );
}
