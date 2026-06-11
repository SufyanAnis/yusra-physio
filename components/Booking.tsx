"use client";

import { useState } from "react";
import { Check, MapPin, Clock, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { services, images } from "@/lib/content";
import { site, areas, waLink } from "@/lib/config";
import Image from "next/image";

const SERVICE_OPTIONS = [
  ...services.map((s) => s.title),
  "Not sure — need advice",
];

const field =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-[0.97rem] text-ink placeholder:text-muted/70 transition-colors focus:border-pine focus:bg-white focus:outline-none";

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    service: SERVICE_OPTIONS[0],
    area: "",
    date: "",
    time: "",
    msg: "",
  });
  const [touched, setTouched] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const nameValid = form.name.trim().length >= 2;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!nameValid) return;
    const lines = [
      "*New Booking Request* 🗓️",
      `*Name:* ${form.name.trim()}`,
      `*Service:* ${form.service}`,
      form.area && `*Area:* ${form.area}`,
      form.date && `*Date:* ${form.date}`,
      form.time && `*Time:* ${form.time}`,
      form.msg && `*Details:* ${form.msg.trim()}`,
    ].filter(Boolean) as string[];
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_1.1fr] lg:gap-14">
      {/* Left: reassurance + areas */}
      <div>
        <span className="eyebrow">Book a session</span>
        <h2 className="h-display mt-3 text-3xl sm:text-4xl">
          Let&apos;s plan your recovery
        </h2>
        <p className="mt-4 max-w-md text-lg text-muted">
          Fill in a few details and tap{" "}
          <span className="font-semibold text-ink">Send on WhatsApp</span> — your
          request opens straight in my chat, pre-filled. I confirm every slot
          personally.
        </p>

        <ul className="mt-7 space-y-3">
          {[
            { icon: WhatsAppIcon, t: "Reply directly from me", s: "No call centres or bots" },
            { icon: Clock, t: "Flexible hours", s: "Mon–Sat, by appointment" },
            { icon: ShieldCheck, t: "No payment now", s: "Pay only after your session is confirmed" },
          ].map(({ icon: Icon, t, s }) => (
            <li key={t} className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-sage-soft text-pine">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-medium text-ink">{t}</span>
                <span className="block text-sm text-muted">{s}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Areas covered */}
        <div className="mt-8 rounded-2xl border border-line bg-cream p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink">
            <MapPin className="h-4 w-4 text-clay" /> Home visits covered across
            Dubai
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {areas.map((a) => (
              <span
                key={a}
                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted"
              >
                {a}
              </span>
            ))}
            <span className="rounded-full bg-sage px-3 py-1 text-xs font-medium text-pine-dark">
              + more — just ask
            </span>
          </div>
        </div>
      </div>

      {/* Right: form */}
      <form
        onSubmit={submit}
        noValidate
        className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-sage-soft" />
        <div className="relative">
          <div className="mb-5 flex items-center gap-3">
            <Image
              src={images.about.src}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-sage"
            />
            <div>
              <p className="font-serif text-lg font-medium text-ink">
                Request an appointment
              </p>
              <p className="text-sm text-muted">Takes under a minute</p>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="bk-name" className="mb-1.5 block text-sm font-medium text-ink">
              Your name <span className="text-clay">*</span>
            </label>
            <input
              id="bk-name"
              type="text"
              className={`${field} ${
                touched && !nameValid ? "border-clay focus:border-clay" : ""
              }`}
              placeholder="e.g. Sara Ahmed"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              aria-invalid={touched && !nameValid}
              aria-describedby="bk-name-err"
              required
            />
            {touched && !nameValid && (
              <p id="bk-name-err" className="mt-1.5 text-sm text-clay">
                Please enter your name so I know who I&apos;m speaking with.
              </p>
            )}
          </div>

          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-service" className="mb-1.5 block text-sm font-medium text-ink">
                Service needed
              </label>
              <select
                id="bk-service"
                className={field}
                value={form.service}
                onChange={(e) => set("service", e.target.value)}
              >
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="bk-area" className="mb-1.5 block text-sm font-medium text-ink">
                Your area
              </label>
              <input
                id="bk-area"
                type="text"
                className={field}
                placeholder="e.g. Dubai Marina"
                value={form.area}
                onChange={(e) => set("area", e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-date" className="mb-1.5 block text-sm font-medium text-ink">
                Preferred date
              </label>
              <input
                id="bk-date"
                type="date"
                className={field}
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="bk-time" className="mb-1.5 block text-sm font-medium text-ink">
                Preferred time
              </label>
              <input
                id="bk-time"
                type="time"
                className={field}
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
              />
            </div>
          </div>

          <div className="mb-5">
            <label htmlFor="bk-msg" className="mb-1.5 block text-sm font-medium text-ink">
              What&apos;s bothering you?{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="bk-msg"
              className={`${field} min-h-[92px] resize-y`}
              placeholder="Briefly describe your pain, injury or goal…"
              value={form.msg}
              onChange={(e) => set("msg", e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-pine px-6 py-4 font-semibold text-cream shadow-cta transition-all duration-200 hover:bg-pine-dark hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine active:translate-y-px"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
            Send on WhatsApp
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm text-muted">
            <Check className="h-4 w-4 text-pine" /> No payment now — opens your
            WhatsApp, pre-filled to {site.shortName}.
          </p>
        </div>
      </form>
    </div>
  );
}
