import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import { profile } from "@/data/profile";
import { SITE } from "@/lib";
import SmoothScroll from "@/components/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: `${profile.short}, ${profile.role.toLowerCase()}`,
  description: `${profile.role} em ${profile.city}. Sites e sistemas web.`,
  authors: [{ name: profile.name, url: profile.links.github }],
  alternates: { canonical: "/" },
  keywords: ["João Crestani", "desenvolvedor web", "analista de sistemas", "Ji-Paraná", "Rondônia", "Next.js", "React", "TypeScript"],
  openGraph: {
    title: `${profile.short}, ${profile.role.toLowerCase()}`,
    description: `${profile.role} em ${profile.city}.`,
    type: "website",
    locale: "pt_BR",
    url: SITE,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "João Crestani, analista de sistemas e desenvolvedor web em Ji-Paraná" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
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
  url: SITE,
  image: `${SITE}/joao.webp`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Anhembi Morumbi" },
  knowsAbout: ["Desenvolvimento web", "Análise de sistemas", "Next.js", "React", "TypeScript"],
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
