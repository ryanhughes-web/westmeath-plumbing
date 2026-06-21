import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";

// Distinctive editorial serif for headlines — far less common than Poppins
const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Clean geometric sans for body — modern, readable, distinct from Open Sans
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Westmeath Plumbing | Expert Plumber in Westmeath, Ireland",
  description:
    "Professional plumber in Westmeath, Ireland. Emergency callouts, boiler servicing, central heating and general plumbing. Available 24/7.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E40AF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${dmSans.variable} h-full antialiased`}
      style={{ backgroundColor: "#ffffff" }}
    >
      <body className="min-h-full flex flex-col" style={{ backgroundColor: "#ffffff" }}>{children}</body>
    </html>
  );
}
