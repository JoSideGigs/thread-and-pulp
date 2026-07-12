import type { Metadata } from "next";
import { Fraunces, Newsreader } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://threadandpulp.com"),
  icons: {
    icon: "/images/TPA_Favicon_TP_Monogram.png",
    apple: "/images/TPA_Favicon_TP_Monogram.png",
  },
  title: "Thread & Pulp Atelier | Original Watercolors, Patterns & Home",
  description:
    "Thread & Pulp Atelier is Ashley Webster’s watercolor studio creating original art, timeless patterns, textiles, and thoughtfully made pieces for the home.",
  openGraph: {
    title: "Thread & Pulp Atelier | Original Watercolors, Patterns & Home",
    description:
      "Thread & Pulp Atelier is Ashley Webster’s watercolor studio creating original art, timeless patterns, textiles, and thoughtfully made pieces for the home.",
    type: "website",
    images: [
      {
        url: "/images/TPA_Bramble_Blackberry01_StyledFlatLay_v01.png",
        width: 1536,
        height: 1024,
        alt: "Original blackberry watercolor painting on handmade paper, resting on linen in warm light.",
      },
    ],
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
      className={`${fraunces.variable} ${newsreader.variable} antialiased`}
    >
      <body className="min-h-svh bg-paper text-deep-brown">{children}</body>
    </html>
  );
}
