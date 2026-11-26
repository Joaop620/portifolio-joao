import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import { profile } from "@/data/profile";
import SmoothScroll from "@/components/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const SITE = "https://portifolio-joao-zeta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: `${profile.short}, ${profile.role.toLowerCase()}`,
  description: `${profile.role} em ${profile.city}. Sites e sistemas web.`,
  authors: [{ name: profile.name, url: profile.links.github }],
  keywords: ["João Crestani", "desenvolvedor web", "analista de sistemas", "Ji-Paraná", "Rondônia", "Next.js", "React", "TypeScript"],
  openGraph: {
    title: `${profile.short}, ${profile.role.toLowerCase()}`,
    description: `${profile.role} em ${profile.city}.`,
    type: "website",
    locale: "pt_BR",
    url: SITE,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "João Crestani: globo com Ji-Paraná marcado e painel de telemetria" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0c",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  address: { "@type": "PostalAddress", addressLocality: "Ji-Paraná", addressRegion: "RO", addressCountry: "BR" },
  sameAs: [profile.links.github, profile.links.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh bg-bg text-fg">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
