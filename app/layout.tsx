import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import { homeUrl, siteOrigin } from "./site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  weight: "500",
  subsets: ["latin"],
});

const brandNameFont = Barlow_Condensed({
  variable: "--font-brand-name",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abul Jaish | Aspiring AI Engineer",
  description:
    "Explore Abul Jaish's portfolio, featuring AI applications, software development projects, technical skills, and professional experience.",
  authors: [{ name: profile.name }],
  metadataBase: new URL(siteOrigin),
  alternates: { canonical: homeUrl },
  openGraph: {
    type: "website",
    url: homeUrl,
    siteName: "Abul Jaish Portfolio",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} ${brandNameFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
