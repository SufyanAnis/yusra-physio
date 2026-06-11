import {
  Bone,
  Dumbbell,
  Bandage,
  HeartPulse,
  Syringe,
  HousePlus,
  MessageSquareText,
  Stethoscope,
  HandHeart,
  LineChart,
  GraduationCap,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const services: Service[] = [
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
    desc: "Structured recovery after surgery to rebuild strength, mobility and confidence — safely paced.",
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
    icon: HousePlus,
    title: "Home Visit Physiotherapy",
    desc: "Full physiotherapy sessions in the comfort of your home — no travel, no waiting rooms.",
  },
];

export const credentials = [
  { abbr: "DPT", label: "Doctor of Physical Therapy", icon: Stethoscope },
  { abbr: "OMPT", label: "Masters in Orthopedic Manual Therapy", icon: GraduationCap },
  { abbr: "DHA", label: "Dubai Health Authority Licensed", icon: BadgeCheck },
  { abbr: "CPD", label: "CPD Certified Practitioner", icon: ShieldCheck },
];

export const steps = [
  {
    icon: MessageSquareText,
    title: "Message on WhatsApp",
    desc: "Tell me your concern and preferred time. I reply personally — no call centres, no forms in triplicate.",
  },
  {
    icon: Stethoscope,
    title: "Home Assessment",
    desc: "I come to you and carry out a thorough orthopedic assessment to find the real cause of your pain.",
  },
  {
    icon: HandHeart,
    title: "Treatment at Home",
    desc: "Hands-on manual therapy and a tailored plan delivered in your own space — comfortable and private.",
  },
  {
    icon: LineChart,
    title: "Track Progress",
    desc: "We reassess regularly, adjust the plan, and build toward lasting, pain-free movement.",
  },
];

export const skills = [
  "Joint Mobilisation",
  "Soft-Tissue Therapy",
  "Electrotherapy",
  "Therapeutic Ultrasound",
  "Hydrotherapy",
  "Kinesiology Taping",
];

export const aboutCredentials = [
  {
    icon: GraduationCap,
    text: "Masters (OMPT) — Orthopedic Manual Physical Therapy, Riphah International University",
  },
  { icon: Stethoscope, text: "Doctor of Physical Therapy (DPT) — five-year clinical degree" },
  { icon: BadgeCheck, text: "DHA Licensed Physiotherapist — Dubai Health Authority" },
  { icon: Sparkles, text: "CPD Certified · trained in Dry Needling & Aesthetics" },
  { icon: ShieldCheck, text: "Hospital & home-care experience across the UAE and Pakistan" },
];

/** Placeholder reviews — edit the text/names freely, no fake star spam. */
export const testimonials = [
  {
    quote:
      "After my knee surgery I dreaded the commute to a clinic. Dr. Yusra came home, and within weeks I was walking without pain. Professional, patient and genuinely caring.",
    name: "A. Rahman",
    detail: "Post-operative knee rehab · Business Bay",
  },
  {
    quote:
      "Years of lower-back pain from desk work — finally someone who assessed the root cause instead of just treating symptoms. The home sessions fit perfectly around my schedule.",
    name: "S. Khan",
    detail: "Chronic back pain · Dubai Marina",
  },
  {
    quote:
      "I tore a hamstring playing football. Her return-to-play programme was structured and safe, and I was back on the pitch stronger than before.",
    name: "M. Ali",
    detail: "Sports injury rehab · JVC",
  },
];

export const faqs = [
  {
    q: "Do you offer home visits across Dubai?",
    a: "Yes — I provide full physiotherapy sessions at your home throughout Dubai, so you recover comfortably without travelling or sitting in waiting rooms.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the booking form below or tap any “Book on WhatsApp” button. Your details open pre-filled in my WhatsApp chat, and I confirm your slot personally.",
  },
  {
    q: "What conditions do you treat?",
    a: "Back and neck pain, joint problems, sports injuries, post-surgery recovery, and chronic musculoskeletal pain — among others. If you're unsure, just message me and ask.",
  },
  {
    q: "What should I prepare for a home session?",
    a: "Comfortable clothing and a small clear space such as a bed or mat. I bring the equipment needed for your assessment and treatment.",
  },
  {
    q: "Are you licensed to practise in Dubai?",
    a: "Yes — I'm a DHA-licensed physiotherapist with a Masters in Orthopedic Manual Physical Therapy and a Doctor of Physical Therapy degree.",
  },
];

/* -------------------------------------------------------------------------
 * IMAGERY — art direction. Swap the `src` for your own photos when ready.
 * Aim for: warm natural light, real treatment moments, calm neutral tones,
 * a consistent therapist + home-care feel (not glossy stock).
 * ----------------------------------------------------------------------- */
export const images = {
  hero: {
    src: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1100&q=80",
    alt: "Physiotherapist consulting with a patient",
    note: "SWAP: a warm, real photo of Dr. Yusra with a patient (or hands-on treatment) in a bright home setting — natural light, calm tones.",
  },
  about: {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80",
    alt: "Therapist guiding a patient through a rehabilitation exercise",
    note: "SWAP: Dr. Yusra guiding a patient through an exercise, or a manual-therapy treatment shot — same warm, clinical-but-human tone.",
  },
};
