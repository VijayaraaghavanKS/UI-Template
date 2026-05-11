import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { clinic } from "@/lib/content";
import { buildMedicalBusinessJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${clinic.name} — ${clinic.tagline}`,
  description: clinic.tagline,
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: `${clinic.name} — ${clinic.tagline}`,
    description: clinic.tagline,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildMedicalBusinessJsonLd(clinic);
  return (
    <html
      lang="en"
      data-vertical={clinic.vertical}
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
