import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://amaterasu-store.vercel.app"),
  title: {
    default: "Amaterasu Store | Velas Artesanais e Aromaterapia",
    template: "%s | Amaterasu Store"
  },
  description: "Velas artesanais feitas à mão com cera vegetal, óleos essenciais e cristais. Transforme seu ambiente com a chama divina da luz e do aroma.",
  keywords: ["velas artesanais", "velas aromáticas", "aromaterapia", "decoração", "presentes", "bem-estar", "espiritualidade", "cristais", "cera vegetal"],
  authors: [{ name: "Amaterasu Store" }],
  creator: "Amaterasu Store",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: "Amaterasu Store | Velas Artesanais e Aromaterapia",
    description: "Velas artesanais feitas à mão com cera vegetal, óleos essenciais e cristais. Transforme seu ambiente com a chama divina da luz e do aroma.",
    siteName: "Amaterasu Store",
    images: [
      {
        url: "/og-image.jpg", // We should ideally have this image
        width: 1200,
        height: 630,
        alt: "Amaterasu Store - Velas Artesanais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amaterasu Store | Velas Artesanais",
    description: "Velas artesanais feitas à mão com cera vegetal e óleos essenciais.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased bg-bg-primary text-text-body font-sans relative`}
      >
        <div 
          className="fixed inset-0 z-0 pointer-events-none opacity-20 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
          }}
        />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
