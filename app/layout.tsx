import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MazajNuts | Premium Nuts & Grocery in Qatar",
  description: "Shop premium nuts, dates, spices and everyday grocery essentials across Qatar."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
