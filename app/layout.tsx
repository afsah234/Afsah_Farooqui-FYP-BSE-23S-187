import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMART RECYCLE — AI & IoT Smart Recycling & Incentive System",
  description:
    "An international-standard environmental technology platform combining real-time AI waste classification, IoT telemetry, precision weight measurement, and an automated recycling reward ecosystem.",
  keywords: [
    "Smart Recycling",
    "AI Waste Classification",
    "IoT Smart Bin",
    "Recycling Rewards",
    "Circular Economy",
    "Sustainable Technology",
  ],
  authors: [{ name: "Smart Recycle Initiative" }],
  openGraph: {
    title: "SMART RECYCLE — AI & IoT Smart Recycling & Incentive System",
    description:
      "Transforming waste management with real-time AI classification, smart bin telemetry, and sustainable incentives.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] antialiased selection:bg-[#22C55E] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}

