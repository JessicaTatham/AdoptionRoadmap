import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd, organizationSchema, websiteSchema } from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adoptionroadmap.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adoption Roadmap",
    template: "%s · Adoption Roadmap",
  },
  description:
    "Adoption doesn't come with a map. Adoption Roadmap covers every path, real costs, timelines, grants, the home study, open adoption, and everything agencies leave out — in one place.",
  keywords: [
    "adoption", "adopt a child", "how to adopt", "adoption process",
    "foster to adopt", "domestic infant adoption", "international adoption",
    "adoption costs", "adoption tax credit", "adoption grants",
    "home study adoption", "open adoption", "single parent adoption",
    "transracial adoption", "adoption timelines", "how long does adoption take",
  ],
  authors: [{ name: "Jess", url: SITE_URL }],
  creator: "Adoption Roadmap",
  publisher: "Adoption Roadmap",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Adoption Roadmap",
    title: "Adoption Roadmap",
    description:
      "Adoption doesn't come with a map. Every path, real costs, timelines, grants, and everything agencies leave out — in one place.",
    images: [
      {
        url: "/logo-full.png",
        width: 1080,
        height: 1080,
        alt: "Adoption Roadmap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adoption Roadmap",
    description:
      "Adoption doesn't come with a map. Every path, real costs, timelines, grants, and everything agencies leave out — in one place.",
    images: ["/logo-full.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
