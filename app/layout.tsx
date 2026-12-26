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

const THEME_INIT_SCRIPT = `(function(){try{var h=new Date().getHours();var auto=(h>=18||h<5)?'night':'day';var saved=localStorage.getItem('bapl-theme');var savedPeriod=localStorage.getItem('bapl-theme-period');var m=(saved==='day'||saved==='night')&&savedPeriod===auto?saved:auto;if(savedPeriod&&savedPeriod!==auto){localStorage.removeItem('bapl-theme');localStorage.removeItem('bapl-theme-period');}var r=document.documentElement;r.setAttribute('data-theme',m);r.classList.remove('light','dark','day-mode','night-mode');r.classList.add(m==='night'?'dark':'light',m==='night'?'night-mode':'day-mode');}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="day"
      suppressHydrationWarning
      className={`h-full w-full day-mode light ${geistSans.variable} ${greatVibes.variable} ${geistSans.className}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full w-full antialiased font-sans"
      >
        {children}
      </body>
    </html>
  );
}
