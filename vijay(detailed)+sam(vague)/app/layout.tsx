import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/lenis-provider";
import { PageFade } from "@/components/page-fade";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Lumen Dental — Care that feels personal",
  description:
    "Family & cosmetic dentistry crafted like art. Lumen Dental, established 2014.",
  openGraph: {
    title: "Lumen Dental",
    description: "Care that feels personal, crafted like art.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <LenisProvider>
          <PageFade>{children}</PageFade>
        </LenisProvider>
      </body>
    </html>
  );
}
