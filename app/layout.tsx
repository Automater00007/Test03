import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import PreviewBridge from "@/components/PreviewBridge";
import SiteChrome from "@/components/SiteChrome";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { site } from "@/lib/content";

/* Xogul type system: Manrope carries the experience, Inter carries the
   information. No serif, no mono, no decorative faces. */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Still Season by Defoy — Pahalgam, Kashmir",
    template: "%s — Still Season",
  },
  description: site.description,
  applicationName: "Still Season",
  authors: [{ name: "Defoy Hotels & Resorts" }],
  keywords: [
    "Still Season",
    "Still Season by Defoy",
    "hotel in Laddi Pahalgam",
    "luxury hotel Pahalgam Kashmir",
    "hotel near Betaab Valley",
    "Defoy Hotels",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Still Season",
    title: "Still Season by Defoy — Pahalgam, Kashmir",
    description: site.description,
    images: [
      {
        url: "/Still-Season/poster-1.webp",
        width: 1600,
        height: 900,
        alt: "A private balcony at Still Season by Defoy with the mountains beyond",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Still Season — A quieter kind of escape in Kashmir",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#e9e1d5",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Still Season",
  description: site.description,
  url: absoluteUrl("/"),
  telephone: "+919541898817",
  email: "stillseason@defoy.in",
  numberOfRooms: 25,
  parentOrganization: { "@type": "Organization", name: "Defoy Hotels & Resorts" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Laddi",
    addressLocality: "Pahalgam",
    addressRegion: "Jammu & Kashmir",
    postalCode: "192401",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Swimming pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Spa and wellness", value: true },
    { "@type": "LocationFeatureSpecification", name: "Fitness centre", value: true },
    { "@type": "LocationFeatureSpecification", name: "Outdoor restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Library bar", value: true },
    { "@type": "LocationFeatureSpecification", name: "24-hour front desk", value: true },
    { "@type": "LocationFeatureSpecification", name: "Airport transfer on request", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Room service", value: true },
    { "@type": "LocationFeatureSpecification", name: "Breakfast included", value: true },
    { "@type": "LocationFeatureSpecification", name: "Family-friendly", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free parking", value: true },
  ],
  checkinTime: "14:00",
  checkoutTime: "12:00",
};

const introScript = `(function(){try{var seen=sessionStorage.getItem('ss-intro');var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var wide=window.innerWidth>=768;if(!seen&&!reduce&&wide){document.documentElement.setAttribute('data-intro','1');}else{document.documentElement.setAttribute('data-hero-instant','1');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[120] -translate-y-24 bg-crimson px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-reveal] .reveal-media{clip-path:none!important;transform:none!important}.intro-stage{display:none!important}`}</style>
        </noscript>

        <SiteChrome>{children}</SiteChrome>
        <PreviewBridge />
      </body>
    </html>
  );
}
