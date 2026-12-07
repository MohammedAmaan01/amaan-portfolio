import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { navLinks, siteConfig } from "@/data/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Cursor } from "@/components/layout/Cursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollAmbience } from "@/components/layout/ScrollAmbience";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mohammed Amaan — Techie, Founder & Content Creator",
    template: "%s — Mohammed Amaan",
  },
  description: siteConfig.description,
  keywords: [
    "Mohammed Amaan",
    "portfolio",
    "AI engineer",
    "mechanical engineering",
    "HITAM",
    "Hyderabad",
    "startup",
    "content creator",
    "computer vision",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "Mohammed Amaan — I Build Things, Explore Ideas & Share What I Learn.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Amaan — Techie, Founder & Content Creator",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#08090D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "Engineer, builder and content creator",
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  sameAs: siteConfig.socials
    .map((social) => social.href)
    .filter((href): href is string => Boolean(href)),
  knowsAbout: [
    "Artificial intelligence",
    "Computer vision",
    "Mechanical engineering",
    "Entrepreneurship",
    "Communication",
  ],
  mainEntityOfPage: siteConfig.url,
  hasOccupation: {
    "@type": "Occupation",
    name: "Engineer and builder",
  },
  worksFor: { "@type": "Organization", name: "Independent" },
  navigation: navLinks.map((link) => ({
    "@type": "SiteNavigationElement",
    name: link.label,
    url: `${siteConfig.url}/${link.href}`,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} min-h-screen bg-ink font-sans text-fg antialiased`}
      >
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink transition-transform duration-200 focus:translate-y-0"
        >
          Skip to content
        </a>

        <div aria-hidden className="noise-layer" />
        <ScrollAmbience />
        <ScrollProgress />
        <Cursor />
        <CommandPalette />
        <Navbar />

        <main id="main" className="relative z-10">
          {children}
        </main>
        <Footer />

        <script
          type="application/ld+json"
          // Structured data is static and generated locally.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
