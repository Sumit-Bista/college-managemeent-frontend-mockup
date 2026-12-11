import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-display-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sagarmatha Vidya Sadan | Jawalakhel, Lalitpur (Hami360 Demo)",
  description:
    "Sagarmatha Vidya Sadan, Jawalakhel, Lalitpur-4, Nepal (Estd. 2055 B.S.). Playgroup to Grade 12 (NEB Code 4210). Demo version of Hami360.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#1E293B] font-sans">
        {children}
      </body>
    </html>
  );
}
