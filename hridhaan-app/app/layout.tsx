import type { Metadata } from "next";
import "./globals.css";
import Ticker from "@/components/Ticker";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: {
    default: "NeuroHelix AI by Hridhaan.ai — Agentic AI infrastructure for regulated life sciences",
    template: "%s — NeuroHelix AI by Hridhaan.ai",
  },
  description:
    "NeuroHelix AI is agentic AI infrastructure for regulated life sciences. Deployed inside your cloud, it reads every document, maps it against a dated rulebook, and returns findings that cite their own evidence — with a full audit trail and generated validation documentation.",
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
