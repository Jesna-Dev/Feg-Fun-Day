import type { Metadata } from "next";
import { Josefin_Sans, Great_Vibes } from "next/font/google";
import "./globals.css";

const josefin = Josefin_Sans({ variable: "--font-josefin", subsets: ["latin"] });
const vibes = Great_Vibes({ variable: "--font-vibes", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Christmas Shop",
  description: "Christmas gifts, trees and decorations",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${josefin.variable} ${vibes.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
