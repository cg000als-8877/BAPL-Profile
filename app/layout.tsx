import type { Metadata } from "next";
import { Geist, Great_Vibes } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Byzid Apparels Profile",
  description:
    "Delivering Quality Apparel Worldwide Since 1995. Ready Made Garments (RMG) Manufacturer in Chattogram, Bangladesh.",
  keywords: [
    "Byzid Apparels",
    "RMG Bangladesh",
    "Apparel Manufacturer",
    "Woven",
    "Knit",
    "Denim",
    "Garments Exporter",
  ],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="day"
      className={`h-full w-full day-mode light ${geistSans.variable} ${greatVibes.variable} ${geistSans.className}`}
    >
      <body className="min-h-full w-full day-mode light antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
