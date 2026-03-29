import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mangal Gold — Fine Jewellery, Kalyan",
  description: "Exquisite handcrafted gold & silver jewellery. BIS Hallmarked. Trusted for generations in Kalyan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}