import type { Metadata } from "next";
import "./globals.css";
import Ticker from "@/components/Ticker";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: {
    default: "NeuroVigil by Hridhaan.ai — Agentic review for regulated decisions",
    template: "%s — NeuroVigil by Hridhaan.ai",
  },
  description:
    "NeuroVigil is an agentic review engine for regulated decisions. It reads every document, maps it against a dated rulebook, and returns findings that cite their own evidence — with a full audit trail and generated validation documentation.",
  metadataBase: new URL("https://hridhaan.ai"),
  openGraph: {
    type: "website",
    images: ["/assets/og.png"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Ticker />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
