import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "ClickAndFax — Upload. Click. Fax. Done.",
  description: "Send a fax online without a fax machine. Prepare your PDF securely in your browser. Fax delivery is coming soon.",
  metadataBase: new URL("https://www.clickandfax.com"),
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f5f9fc", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${geist.variable} ${geistMono.variable} font-sans`}>{children}</body></html>;
}
