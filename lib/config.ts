/* =========================================================================
 *  ⚙️  EDIT YOUR DETAILS HERE — this is the only file you need to change.
 * ========================================================================= */

export const site = {
  name: "Yusra Arif",
  role: "Physiotherapist · OMPT",

  // WhatsApp number in INTERNATIONAL format, digits only.
  // UAE example: 9715XXXXXXXX  (drop the leading 0, no +, no spaces)  👇 CHANGE THIS
  whatsapp: "923351105885",

  location: "Dubai, United Arab Emirates",
  linkedin: "https://www.linkedin.com/in/yusraarif-52b3001b7",

  // Default greeting used by the nav / hero / floating buttons
  hello: "Hi Yusra! I'd like to ask about physiotherapy / book a session.",
};

/** Build a WhatsApp deep link with a pre-filled message. */
export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
