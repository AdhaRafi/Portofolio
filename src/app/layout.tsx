import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter_Tight, JetBrains_Mono, Caveat } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://portofolio-adharafi.vercel.app";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-sans-face",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display-face",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-script-face",
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adha Rafi Nurfaiz — Pengembang Web Fullstack & UI/UX",
    template: "%s | Adha Rafi Nurfaiz",
  },
  description:
    "Portofolio Adha Rafi Nurfaiz (RafiKuy), pengembang web fullstack Laravel, Next.js, React, TypeScript, dan perancang UI/UX dari SMK Telkom Purwokerto.",
  keywords: [
    "Adha Rafi Nurfaiz",
    "RafiKuy",
    "Web Developer",
    "Fullstack Developer",
    "Laravel",
    "Next.js",
    "React",
    "TypeScript",
    "UI/UX Designer",
    "SMK Telkom Purwokerto",
    "Portofolio",
  ],
  authors: [{ name: "Adha Rafi Nurfaiz", url: "https://github.com/AdhaRafi" }],
  creator: "Adha Rafi Nurfaiz",
  publisher: "Adha Rafi Nurfaiz",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "Adha Rafi Nurfaiz — RafiKuy",
    title: "Adha Rafi Nurfaiz — Pengembang Web Fullstack & UI/UX",
    description:
      "Portofolio Adha Rafi Nurfaiz: 9 proyek nyata GitHub meliputi Laravel, Next.js, React, 3D WebGL, Android AI, dan open source (101+ bintang GitHub).",
    images: [
      {
        url: "/assets/images/antigravity-banner.webp",
        width: 960,
        height: 540,
        alt: "Portofolio Adha Rafi Nurfaiz — Fullstack Web Developer & UI/UX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adha Rafi Nurfaiz — Pengembang Web Fullstack & UI/UX",
    description:
      "Pengembang web fullstack Laravel, Next.js, React, TypeScript, dan perancang antarmuka UI/UX dari Purwokerto.",
    images: ["/assets/images/antigravity-banner.webp"],
  },
  icons: {
    icon: "/assets/images/tree-logo.png",
    apple: "/assets/images/tree-logo.png",
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adha Rafi Nurfaiz",
  alternateName: "RafiKuy",
  url: SITE_URL,
  image: `${SITE_URL}/assets/images/hero-dev.webp`,
  jobTitle: "Fullstack Web Developer & UI/UX Designer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Purwokerto",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "SMK Telkom Purwokerto",
  },
  sameAs: [
    "https://github.com/AdhaRafi",
    "https://www.instagram.com/rafiiwow_",
  ],
  knowsAbout: [
    "Laravel",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "MySQL",
    "Three.js",
    "Figma",
    "UI/UX Design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${plusJakartaSans.variable} ${interTight.variable} ${caveat.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.classList.toggle('dark', theme === 'dark');
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
