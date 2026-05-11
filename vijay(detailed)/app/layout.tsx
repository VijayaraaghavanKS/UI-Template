import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saffron & Stone — A bungalow kitchen in Bengaluru.",
  description:
    "Ten years cooking seasonal Indian fare off Lavelle Road. Tuesday through Sunday, from 6:30. Reservations by phone or WhatsApp.",
  openGraph: {
    title: "Saffron & Stone",
    description: "A bungalow kitchen in Bengaluru. Open Tuesday to Sunday from 6:30.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrument.variable} ${inter.variable}`}>
      <body className="bg-ember text-ivory relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
