export type SocialLink = {
  label: string;
  href: string | null;
  handle?: string;
};

/**
 * CONTENT CHECKLIST — all socials below are live links.
 * A social becomes a live link as soon as its href is set.
 */
export const siteConfig = {
  name: "Mohammed Amaan",
  wordmark: "AMAAN",
  location: "Hyderabad, India",
  email: "mohammedamaan4369@gmail.com" as string | null,
  emailIsPlaceholder: false,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  positioning: "I Build Things, Explore Ideas & Share What I Learn.",
  description:
    "Mohammed Amaan — engineer, builder and content creator from Hyderabad. Exploring the intersection of technology, entrepreneurship and communication.",
  currentlyBuilding: "AI Growth OS",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/MohammedAmaan01",
      handle: "MohammedAmaan01",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/mohammed-amaan01",
      handle: "mohammed-amaan01",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/beingtheamaan/",
      handle: "beingtheamaan",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@mohammedamaan5095",
      handle: "@mohammedamaan5095",
    },
  ] as SocialLink[],
};

/** Email CTAs open a prefilled Gmail compose window instead of a local mail app. */
export const emailComposeUrl = siteConfig.email
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}`
  : null;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Tech", href: "#tech" },
  { label: "Ventures", href: "#ventures" },
  { label: "Content", href: "#content" },
  { label: "Contact", href: "#contact" },
] as const;

export const sectionLinks = [
  ...navLinks,
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Exploring", href: "#exploring" },
] as const;
