import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Loader from "@/components/site/Loader";
import MobileBar from "@/components/site/MobileBar";
import Providers from "@/components/site/Providers";
import { shop } from "@/config/shop";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: "900",
  style: "italic",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: `Daily Grind Barbershop: ₱${shop.pricePhp} Haircuts, Walk-ins, Tugbok Davao`,
    template: "%s | Daily Grind Barbershop",
  },
  description: `Walk-ins only, no appointments. ₱${shop.pricePhp} fades, regular cuts, kids cuts, beard trims and hair designs by ${shop.barber.name} ${shop.barber.surname} on Molave St, Tugbok, Davao City. Hair wax, paste, pomade and clay for sale.`,
};

// TODO confirm with Niko: add url and image (absolute URL) once the domain exists
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: shop.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${shop.address.street}, ${shop.address.locality}`,
    addressLocality: shop.address.city,
    addressRegion: shop.address.region,
    addressCountry: shop.address.country,
  },
  geo: { "@type": "GeoCoordinates", ...shop.geo },
  telephone: shop.phoneIntl || undefined,
  priceRange: `₱${shop.pricePhp}`,
  hasMap: shop.mapUrl,
  openingHoursSpecification: shop.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.schema,
    opens: h.open,
    closes: h.close,
  })),
  sameAs: [shop.facebook, shop.instagram, shop.tiktok].filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-PH"
      data-scroll-behavior="smooth" // Next turns smooth scroll off during route changes, so new pages open at the top
      suppressHydrationWarning
      className={`${inter.variable} ${montserrat.variable} antialiased`}
    >
      <body className="bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Providers>
          <Loader />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3"
          >
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
