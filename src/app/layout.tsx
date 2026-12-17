import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { JsonLd } from "@/components/ui";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

// next/font héberge les polices sur le site lui-même : aucune requête vers Google côté visiteur.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Électricien à Toulouse – E-CONNEX, électricité générale",
    template: "%s",
  },
  description:
    "Électricien à Toulouse depuis 2016 : rénovation, tableau, mise aux normes, dépannage, éclairage et bornes de recharge. Devis gratuit. Tél. 07 60 78 14 16.",
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "E-CONNEX, électricien à Toulouse" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e1013",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <Header />
        <main id="contenu" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
