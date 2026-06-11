import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site, waLink } from "@/lib/config";

type Variant = "primary" | "onDark" | "outline";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px";

const variants: Record<Variant, string> = {
  // premium deep-teal primary CTA (with WhatsApp glyph)
  primary:
    "bg-pine text-cream shadow-cta hover:bg-pine-dark hover:shadow-lift focus-visible:outline-pine",
  onDark:
    "bg-cream text-pine hover:bg-white shadow-cta focus-visible:outline-cream",
  outline:
    "border border-pine/25 bg-transparent text-pine hover:border-pine hover:bg-sage-soft focus-visible:outline-pine",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export function CtaButton({
  children = "Book on WhatsApp",
  href,
  message,
  variant = "primary",
  size = "lg",
  withIcon = true,
  className = "",
}: {
  children?: React.ReactNode;
  href?: string;
  message?: string;
  variant?: Variant;
  size?: Size;
  withIcon?: boolean;
  className?: string;
}) {
  const link = href ?? waLink(message ?? site.hello);
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {withIcon && (
        <WhatsAppIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
      )}
      {children}
    </a>
  );
}
