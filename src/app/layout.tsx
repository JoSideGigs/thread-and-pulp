import type { Metadata } from "next";
import { Fraunces, Newsreader } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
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
  title: "Thread & Pulp Atelier | Original Fine Art by Ashley Webster",
  description:
    "Discover original fine art from Thread & Pulp Atelier, an independent artist-led studio working in acrylic, watercolor, and mixed media. Explore available original paintings and preview forthcoming print and textile collections.",
  openGraph: {
    title: "Thread & Pulp Atelier | Original Fine Art by Ashley Webster",
    description:
      "Discover original fine art from Thread & Pulp Atelier, an independent artist-led studio working in acrylic, watercolor, and mixed media. Explore available original paintings and preview forthcoming print and textile collections.",
    type: "website",
    images: [
      {
        url: "/images/in-her-own-time-main-v2.jpg",
        width: 1524,
        height: 1202,
        alt: "Original acrylic painting of an ivory and blush Southern magnolia in full bloom with two buds, on a muted blue ground.",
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
      <GoogleAnalytics />
    </html>
  );
}
