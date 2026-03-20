import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArchVision AI",
  description: "Premium AI architecture and interior design platform"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
