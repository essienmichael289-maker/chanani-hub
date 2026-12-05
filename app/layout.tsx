import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chanani Hub | Women's Footwear",
  description: "Shop women's heels, shoes, slippers and sandals at Chanani Hub.",
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
