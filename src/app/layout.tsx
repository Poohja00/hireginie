import type { Metadata } from "next";
import { Sora, Mallanna, Inter_Tight } from "next/font/google";
import "./globals.css";
import ConditionalNavbar from "@/components/ConditionalNavbar";
import SiteChrome from "@/components/SiteChrome";
import StayBar from "@/components/StayBar";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const ui = Inter_Tight({ variable: "--font-ui", subsets: ["latin"], weight: ["400", "500", "600"] });

const mallanna = Mallanna({
  variable: "--font-mallanna",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "IT and Non-IT Recruitment Agency in India | Hireginie",
  description:
    "Pan India recruitment partner for startups and enterprises. IT, non-IT, leadership and volume hiring by a fully remote team of expert recruiters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${mallanna.variable} ${ui.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ConditionalNavbar />
        <main className="flex-1">{children}</main>
        <SiteChrome />
        <StayBar />
      </body>
    </html>
  );
}
