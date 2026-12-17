import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "HelixGuard deploys inside your cloud, connects to your files, records and data feeds, and delivers findings with a full audit trail.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
