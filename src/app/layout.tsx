import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans-face",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display-face",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adha Rafi Nurfaiz — Pengembang Web Fullstack & UI/UX",
  description:
    "Portofolio Adha Rafi Nurfaiz (RafiKuy), siswa PPLG SMK Telkom Purwokerto. Proyek web fullstack, perancangan antarmuka UI/UX, dan rekam jejak prestasi.",
  keywords: [
    "Adha Rafi Nurfaiz",
    "RafiKuy",
    "Web Developer",
    "Fullstack",
    "UI/UX",
    "PPLG",
    "SMK Telkom Purwokerto",
    "Portofolio",
    "Next.js",
  ],
  authors: [{ name: "Adha Rafi Nurfaiz" }],
  icons: {
    icon: "/assets/images/tree-logo.png",
  },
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
      className={`${plusJakartaSans.variable} ${interTight.variable} ${jetbrainsMono.variable} dark`}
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
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
