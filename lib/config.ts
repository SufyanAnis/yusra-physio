/* =========================================================================
 *  ⚙️  EDIT YOUR DETAILS HERE — the only file you need to change for contact info.
 * ========================================================================= */

export const site = {
  name: "Dr. Yusra Arif",
  shortName: "Yusra Arif",
  role: "Physiotherapist · OMPT",

  // WhatsApp number in INTERNATIONAL format, digits only (no +, no spaces).
  whatsapp: "923351105885",

  location: "Dubai, United Arab Emirates",
  linkedin: "https://www.linkedin.com/in/yusraarif-52b3001b7",
  siteUrl: "https://yusra-physio-next.vercel.app",

  hello:
    "Hi Dr. Yusra! I'd like to ask about home-visit physiotherapy / book a session.",
};

/** Areas covered for home visits across Dubai (edit freely). */
export const areas = [
  "Downtown",
  "Business Bay",
  "Dubai Marina",
  "JLT",
  "JVC",
  "Palm Jumeirah",
  "Al Barsha",
  "Jumeirah",
  "Deira",
  "Mirdif",
  "Arabian Ranches",
  "Dubai Hills",
];

/** Build a WhatsApp deep link with a pre-filled message. */
export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
