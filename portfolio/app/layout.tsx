import type { Metadata } from "next";
import { Grenze } from "next/font/google";
import localFont from "next/font/local";
import ScrollReveal from "./components/ScrollReveal";
import SiteFooter from "./components/SiteFooter";
import "./globals.css";

// Asset, drawn 1.55 times taller so that headings are easier to read.
const asset = localFont({
  variable: "--font-asset",
  weight: "400",
  src: "./fonts/asset-tall.woff2",
  adjustFontFallback: false,
});

const grenze = Grenze({
  variable: "--font-grenze",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sylviasun.com"),
  title: "Sylvia Sun | Software Engineer",
  description:
    "The portfolio of Sylvia Sun, a software engineer working across interface design, AI, software, and games.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName: "Sylvia Sun",
    locale: "en_US",
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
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
      className={`${asset.variable} ${grenze.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ScrollReveal />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
