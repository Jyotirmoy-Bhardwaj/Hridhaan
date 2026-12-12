import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "NeuroHelix AI deploys agentic AI infrastructure inside your cloud, connects to your document sources, and delivers findings with full audit trail.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
