"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Bone,
  Dumbbell,
  Bandage,
  HeartPulse,
  Syringe,
  Home,
  MapPin,
  Clock,
  GraduationCap,
  BadgeCheck,
  ShieldCheck,
  Stethoscope,
  Star,
  ArrowRight,
  Check,
  Sparkles,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site, waLink } from "@/lib/config";

const IMG = {
  hero: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1100&q=80",
  about:
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80",
  cta: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?auto=format&fit=crop&w=1600&q=80",
};

const SERVICES = [
  {
    icon: Bone,
    title: "Orthopedic & Manual Therapy",
    desc: "Joint & soft-tissue mobilisation for neck, back and joint pain — evidence-based hands-on care to restore movement.",
  },
  {
    icon: Dumbbell,
    title: "Sports Injury Rehab",
    desc: "Recovery and return-to-play programmes for athletes — strains, sprains and overuse injuries.",
  },
  {
    icon: Bandage,
    title: "Post-Operative Rehab",
    desc: "Structured recovery after surgery to rebuild strength, mobility and confidence safely.",
  },
  {
    icon: HeartPulse,
    title: "Chronic Pain Management",
    desc: "Long-term relief for persistent musculoskeletal pain with personalised, progressive care.",
  },
  {
    icon: Syringe,
    title: "Dry Needling & Taping",
    desc: "Trigger-point dry needling and kinesiology taping to ease pain and support healing.",
  },
  {
    icon: Home,
    title: "Home Visit Physiotherapy",
    desc: "Full physiotherapy sessions in the comfort of your home — no travel, no waiting rooms.",
  },
];

const CREDENTIALS = [
  { icon: GraduationCap, text: "Masters (OMPT) — Orthopedic Manual Physical Therapy, Riphah Intl. University" },
  { icon: Stethoscope, text: "Doctor of Physical Therapy (DPT) — 5-year degree" },
  { icon: BadgeCheck, text: "DHA Licensed Physiotherapist — Dubai Health Authority" },
  { icon: Sparkles, text: "CPD Certified · Dry Needling & Aesthetics trained" },
  { icon: ShieldCheck, text: "Hospital + home-care experience across UAE & Pakistan" },
];

const SKILLS = [
  "Joint Mobilisation",
  "Soft-Tissue Therapy",
  "Electrotherapy",
  "Ultrasound",
  "Hydrotherapy",
  "Kinesiology Taping",
];

const FAQS = [
  {
    q: "Do you offer home visits?",
    a: "Yes — I provide full physiotherapy sessions at your home across Dubai, so you recover comfortably without travelling.",
  },
  {
    q: "How do I book an appointment?",
    a: "Fill in the booking form below and tap “Send on WhatsApp”, or message me directly. I'll confirm your slot and share the details.",
  },
  {
    q: "What conditions do you treat?",
    a: "Back & neck pain, joint problems, sports injuries, post-surgery recovery, and chronic musculoskeletal pain — among others. If you're unsure, just ask.",
  },
  {
    q: "What should I prepare for a home session?",
    a: "Comfortable clothing and a small clear space. I bring the equipment needed for your assessment and treatment.",
  },
  {
    q: "Are you licensed in Dubai?",
    a: "Yes — I'm a DHA-licensed physiotherapist with a Masters in Orthopedic Manual Physical Therapy.",
  },
];

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const helloHref = waLink(site.hello);

  return (
    <div>
      {/* ===================== NAV ===================== */}
      <header className="sticky top-0 z-50 border-b border-[#e4e0d7] bg-sand/80 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-dark font-serif text-lg font-bold text-white">
              YA
            </span>
            <span className="font-bold leading-tight">
              Yusra Arif
              <span className="block text-[0.72rem] font-medium text-[#5d6b6a]">
                Physiotherapist · OMPT
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {["Services", "About", "Book", "FAQ"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-[0.95rem] font-medium text-[#5d6b6a] transition hover:text-ink"
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={helloHref}
              target="_blank"
              rel="noopener"
              className="hidden items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-[0.92rem] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,211,102,.7)] transition hover:bg-wa-dark sm:flex"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Book Now
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#e4e0d7] md:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-[#e4e0d7] bg-sand px-5 py-3 md:hidden">
            {["Services", "About", "Book", "FAQ"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 font-medium text-[#5d6b6a]"
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      <span id="top" />

      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden pb-12 pt-14">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-soft blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-brand-dark">
              <MapPin className="h-4 w-4" /> DHA Licensed · Dubai
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
              Move better,{" "}
              <span className="text-brand">live pain-free</span> — physiotherapy
              at your home.
            </h1>
            <p className="mt-4 max-w-md text-lg text-[#5d6b6a]">
              Personalised, evidence-based rehab for back, joint, sports &
              post-surgery recovery — delivered with care, wherever you are.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={helloHref}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2.5 rounded-full bg-wa px-6 py-3.5 font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,211,102,.7)] transition hover:bg-wa-dark"
              >
                <WhatsAppIcon /> Book on WhatsApp
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#e4e0d7] bg-white px-6 py-3.5 font-semibold text-brand-dark transition hover:border-brand"
              >
                View Services <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-7">
              {[
                ["5+ yrs", "Clinical experience"],
                ["Masters", "Orthopedic Manual Therapy"],
                ["Home", "Visits across Dubai"],
              ].map(([b, s]) => (
                <div key={s} className="flex flex-col">
                  <b className="font-serif text-2xl text-brand-dark">{b}</b>
                  <small className="text-[0.85rem] text-[#5d6b6a]">{s}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[28px] border border-[#e4e0d7] bg-white p-2.5 shadow-soft">
              <Image
                src={IMG.hero}
                alt="Physiotherapy consultation"
                width={900}
                height={760}
                priority
                className="h-[420px] w-full rounded-[20px] object-cover"
              />
            </div>
            <div className="animate-floaty absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#e4e0d7] bg-white px-5 py-4 shadow-soft sm:block">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft">
                  <BadgeCheck className="h-6 w-6 text-brand" />
                </span>
                <div>
                  <b className="block text-sm">DHA Licensed</b>
                  <small className="text-[0.8rem] text-[#5d6b6a]">
                    Masters in Manual Therapy
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section
        id="services"
        className="border-y border-[#e4e0d7] bg-white py-16"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto mb-11 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-brand-dark">
              What I treat
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Specialised physiotherapy services
            </h2>
            <p className="mt-3 text-[#5d6b6a]">
              Tailored treatment plans built around your goals — assessed,
              treated, and progressed by a Masters-qualified manual therapist.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <a
                key={s.title}
                href="#book"
                className="group rounded-2xl border border-[#e4e0d7] bg-sand p-7 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mb-2 font-serif text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="text-[0.94rem] text-[#5d6b6a]">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand opacity-0 transition group-hover:opacity-100">
                  Book this <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section id="about" className="py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div className="relative">
            <Image
              src={IMG.about}
              alt="Manual therapy treatment"
              width={1000}
              height={760}
              className="h-[440px] w-full rounded-[24px] border border-[#e4e0d7] object-cover shadow-soft"
            />
            <div className="absolute bottom-5 right-5 rounded-2xl bg-brand px-6 py-4 text-white shadow-soft">
              <b className="block font-serif text-3xl">5+</b>
              <small className="text-[0.8rem] opacity-90">years of care</small>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-brand-dark">
              About me
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Patient-centred care, rooted in empathy.
            </h2>
            <p className="mt-4 text-[#5d6b6a]">
              I deliver personalised care to individuals with orthopedic
              conditions — from athletes and post-operative patients to those
              living with chronic musculoskeletal pain. Every plan is tailored
              to your unique needs and goals.
            </p>
            <p className="mt-3 text-[#5d6b6a]">
              I conduct thorough assessments, set clear treatment objectives,
              and reassess your progress regularly — using manual therapy,
              electrotherapy, hydrotherapy, dry needling and more.
            </p>

            <ul className="mt-6 space-y-2.5">
              {CREDENTIALS.map((c) => (
                <li key={c.text} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-lg bg-brand-soft">
                    <c.icon className="h-4 w-4 text-brand" />
                  </span>
                  <span className="text-[0.96rem]">{c.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {SKILLS.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-brand-dark"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA BAND ===================== */}
      <section className="relative overflow-hidden">
        <Image
          src={IMG.cta}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-16 text-center text-white">
          <h2 className="max-w-2xl font-serif text-3xl font-semibold sm:text-4xl">
            Ready to start feeling better?
          </h2>
          <p className="max-w-xl text-white/85">
            Book a home visit or consultation today — I'll personally confirm
            your appointment over WhatsApp.
          </p>
          <a
            href={helloHref}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2.5 rounded-full bg-wa px-7 py-4 font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.8)] transition hover:bg-wa-dark"
          >
            <WhatsAppIcon /> Message me on WhatsApp
          </a>
        </div>
      </section>

      {/* ===================== BOOKING ===================== */}
      <BookingSection />

      {/* ===================== FAQ ===================== */}
      <section id="faq" className="py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-brand-dark">
              Questions
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Frequently asked
            </h2>
          </div>
          <div className="mx-auto flex max-w-3xl flex-col gap-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-2xl border border-[#e4e0d7] bg-white px-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold">
                  {f.q}
                  <span className="text-2xl font-light text-brand group-open:hidden">
                    +
                  </span>
                  <span className="hidden text-2xl font-light text-brand group-open:block">
                    –
                  </span>
                </summary>
                <p className="pb-4 text-[0.96rem] text-[#5d6b6a]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-ink py-12 text-[#cfd9d8]">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap justify-between gap-8 pb-8">
            <div className="max-w-xs">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white font-serif text-lg font-bold text-brand-dark">
                  YA
                </span>
                <span className="font-bold text-white">Yusra Arif</span>
              </div>
              <p className="mt-3.5 text-[0.92rem] text-[#9aa7a6]">
                DHA-licensed physiotherapy & home-visit rehab in Dubai.
                Personalised, evidence-based care.
              </p>
            </div>
            <div className="flex gap-12">
              <div>
                <h4 className="mb-3 text-[0.8rem] font-semibold uppercase tracking-wider text-[#7e8c8b]">
                  Explore
                </h4>
                {["Services", "About", "Book", "FAQ"].map((l) => (
                  <a
                    key={l}
                    href={`#${l.toLowerCase()}`}
                    className="mb-2 block text-[0.95rem] hover:text-white"
                  >
                    {l}
                  </a>
                ))}
              </div>
              <div>
                <h4 className="mb-3 text-[0.8rem] font-semibold uppercase tracking-wider text-[#7e8c8b]">
                  Connect
                </h4>
                <a
                  href={helloHref}
                  target="_blank"
                  rel="noopener"
                  className="mb-2 flex items-center gap-2 text-[0.95rem] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener"
                  className="mb-2 flex items-center gap-2 text-[0.95rem] hover:text-white"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-2.5 border-t border-white/10 pt-6 text-[0.85rem] text-[#7e8c8b]">
            <span>© {new Date().getFullYear()} Yusra Arif · Physiotherapist, Dubai</span>
            <span>DHA Licensed · CPD Certified</span>
          </div>
        </div>
      </footer>

      {/* ===================== FLOATING WHATSAPP ===================== */}
      <a
        href={helloHref}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="animate-pulse2 fixed bottom-6 right-5 z-50 grid h-15 w-15 place-items-center rounded-full bg-wa shadow-[0_14px_30px_-8px_rgba(37,211,102,.8)]"
        style={{ height: 60, width: 60 }}
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
      </a>
    </div>
  );
}

/* ===================== BOOKING FORM (client) ===================== */
function BookingSection() {
  const [form, setForm] = useState({
    name: "",
    service: SERVICES[0].title,
    area: "",
    date: "",
    time: "",
    msg: "",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "*New Booking Request* 🗓️",
      `*Name:* ${form.name || "-"}`,
      `*Service:* ${form.service}`,
      form.area && `*Area:* ${form.area}`,
      form.date && `*Date:* ${form.date}`,
      form.time && `*Time:* ${form.time}`,
      form.msg && `*Details:* ${form.msg}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  };

  const input =
    "w-full rounded-xl border-[1.5px] border-[#e4e0d7] bg-white px-4 py-3 text-[0.97rem] outline-none transition focus:border-brand";

  return (
    <section id="book" className="border-t border-[#e4e0d7] bg-white py-16">
      <div className="mx-auto grid max-w-6xl items-start gap-11 px-5 md:grid-cols-[1fr_1.2fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-brand-dark">
            Book a session
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            Let&apos;s plan your recovery
          </h2>
          <p className="mt-3.5 text-[#5d6b6a]">
            Fill in a few details and tap <b>Send on WhatsApp</b> — your request
            opens straight in my chat, pre-filled. I&apos;ll confirm your slot
            personally.
          </p>

          <div className="mt-6 space-y-1">
            {[
              { Icon: WhatsAppIcon, t: "WhatsApp", s: "Fastest way to reach me" },
              { Icon: Home, t: "Home visits", s: "Across Dubai" },
              { Icon: Clock, t: "Flexible hours", s: "Mon–Sat, by appointment" },
            ].map(({ Icon, t, s }) => (
              <div
                key={t}
                className="flex items-center gap-3 border-b border-[#e4e0d7] py-3.5 last:border-0"
              >
                <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <b className="block">{t}</b>
                  <small className="text-[#5d6b6a]">{s}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={submit}
          className="rounded-3xl border border-[#e4e0d7] bg-sand p-7"
        >
          <div className="mb-4">
            <label className="mb-1.5 block text-[0.9rem] font-semibold">
              Your name
            </label>
            <input
              className={input}
              placeholder="e.g. Sara Ahmed"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              required
            />
          </div>

          <div className="mb-4 grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[0.9rem] font-semibold">
                Service needed
              </label>
              <select
                className={input}
                value={form.service}
                onChange={(e) => set("service", e.target.value)}
              >
                {SERVICES.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
                <option>Not sure — need advice</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[0.9rem] font-semibold">
                Your area
              </label>
              <input
                className={input}
                placeholder="e.g. JVC, Marina"
                value={form.area}
                onChange={(e) => set("area", e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4 grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[0.9rem] font-semibold">
                Preferred date
              </label>
              <input
                type="date"
                className={input}
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[0.9rem] font-semibold">
                Preferred time
              </label>
              <input
                type="time"
                className={input}
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-[0.9rem] font-semibold">
              What&apos;s bothering you? (optional)
            </label>
            <textarea
              className={`${input} min-h-[88px] resize-y`}
              placeholder="Briefly describe your pain, injury or goal…"
              value={form.msg}
              onChange={(e) => set("msg", e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-wa px-6 py-4 font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,211,102,.7)] transition hover:bg-wa-dark"
          >
            <WhatsAppIcon /> Send on WhatsApp
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[0.82rem] text-[#5d6b6a]">
            <Check className="h-4 w-4 text-brand" /> No payment now · I&apos;ll
            confirm your appointment personally.
          </p>
        </form>
      </div>
    </section>
  );
}
