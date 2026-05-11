import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saffron & Stone — Slow food, told in three courses.",
  description:
    "A fine-dining kitchen in Bengaluru cooking seasonal Indian fare with a point of view. Reservations open daily.",
  openGraph: {
    title: "Saffron & Stone",
    description: "Slow food, told in three courses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-cream text-ink grain-overlay relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
