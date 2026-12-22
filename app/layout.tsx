import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Sans } from "next/font/google";
import { OG_IMAGE } from "@/lib/meta";
import { MOTION_SCRIPT } from "@/lib/motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--ff-sans" });
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ff-display" });

const SITE_TITLE = `${SITE_NAME} | Built by students. Flown by kids.`;
const SITE_DESCRIPTION =
  "We are students in Frisco, Texas. We build glider kits and give them to kids, who put them together and fly them.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "AeroServe",
    "youth program",
    "nonprofit",
    "STEM",
    "aerospace engineering",
    "volunteer hours",
    "student led",
    "Frisco TX",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: OG_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: OG_IMAGE,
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

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable}`}
      data-scroll-behavior="smooth"
      // MOTION_SCRIPT and SiteNav set data attributes on this element.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
