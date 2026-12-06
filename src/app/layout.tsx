import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://rootedfaith.ca";
const TITLE = "Islamic Preschool & Kindergarten in Ottawa · Rooted Faith Islamic Academy";
const DESCRIPTION =
  "Rooted Faith Islamic Academy is an Islamic preschool and kindergarten in Ottawa for ages 2.5–5: a full-day preschool and Junior & Senior Kindergarten with daily Arabic, Quran and Montessori-inspired learning. Book a tour.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Rooted Faith Islamic Academy",
  },
  description: DESCRIPTION,
  keywords: [
    "Islamic preschool Ottawa",
    "Islamic kindergarten Ottawa",
    "Islamic daycare Ottawa",
    "Muslim daycare Ottawa",
    "Arabic daycare Ottawa",
    "Arabic kindergarten Ottawa",
    "Islamic school Ottawa",
    "Muslim school Ottawa",
    "Montessori Islamic school",
    "JK SK Ottawa",
    "Rooted Faith Islamic Academy",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: "Rooted Faith Islamic Academy",
    title: TITLE,
    description:
      "Ottawa's Islamic preschool and Junior & Senior Kindergarten: Montessori-inspired learning, daily Arabic, Quran and Islamic values for ages 2.5–5.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Rooted Faith Islamic Academy classroom in Ottawa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Ottawa's Islamic preschool and Junior & Senior Kindergarten: Montessori-inspired learning, daily Arabic, Quran and Islamic values for ages 2.5–5.",
    images: ["/og.jpg"],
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
};

const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": ["School", "Preschool"],
  "@id": `${SITE_URL}/#school`,
  name: "Rooted Faith Islamic Academy",
  alternateName: "Rooted Faith",
  description:
    "Islamic school in Ottawa offering a full-day preschool (ages 2.5–4) and Junior and Senior Kindergarten (ages 4–5) with Montessori-inspired learning, daily Arabic, Quran, and Islamic values.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/og.jpg`,
  telephone: "+1-613-213-5227",
  email: "rootedfaithia@hotmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "900 Dynes Rd",
    addressLocality: "Ottawa",
    addressRegion: "ON",
    postalCode: "K2C 3L6",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.3694474,
    longitude: -75.7043661,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:45",
      closes: "16:15",
    },
  ],
  areaServed: {
    "@type": "City",
    name: "Ottawa",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-[var(--font-inter)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
