import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WTC Nepal CMS",
  description: "Lightweight Strapi-compatible CMS/API for WTC Nepal"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
