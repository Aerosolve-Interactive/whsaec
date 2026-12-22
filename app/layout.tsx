import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { OG_IMAGE } from "@/lib/meta";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--ff-sans" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--ff-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--ff-mono" });

const SITE_TITLE = `${SITE_NAME} | We build gliders. Kids make them fly.`;
const SITE_DESCRIPTION =
  "A student-led youth nonprofit in Frisco, TX. Members learn aerospace engineering, build glider kits, and donate them to kids who finish and fly their own.";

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
  themeColor: "#0a1628",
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
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
