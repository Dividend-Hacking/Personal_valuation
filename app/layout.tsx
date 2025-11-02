import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Using Inter font for clean, modern typography
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IPO Worth Calculator - What's Your Personal Valuation?",
  description: "Discover your personal IPO worth based on your metrics. Calculate your P/E ratio and find out what you'd be worth if you were a publicly traded company.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
