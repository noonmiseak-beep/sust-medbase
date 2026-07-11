import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ClickRipple from "@/components/ui/ClickRipple";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SUST MedBase | Everything a Medical Student Needs",
  description:
    "The official digital platform of SUMSA — a calmer way to manage every medical school resource.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#071722] font-sans text-white">
      <ClickRipple />
      {children}
      </body>
    </html>
  );
}
