import type { Metadata } from "next";
import "./globals.css";
import Ticker from "@/components/Ticker";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: {
    default: "Hridhaan.ai — Agentic AI infrastructure for regulated life sciences",
    template: "%s — Hridhaan.ai",
  },
  description:
    "Hridhaan.ai builds agentic AI infrastructure for regulated life sciences. HelixGuard, its platform, accelerates biosecurity, clinical, quality and safety workflows — deployed inside your cloud with full traceability, evidence-linked findings and human oversight.",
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
