import type { Metadata } from "next";
import { PreviewProvider } from "@/components/preview-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "MiniMii — A little company for your desktop", template: "%s · MiniMii" },
  description: "Meet Cyrus, Firstmate, and Mags. A small macOS companion with 20 outfits plus the original. Explore MiniMii and its dashboard preview.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><PreviewProvider>{children}</PreviewProvider></body></html>;
}
