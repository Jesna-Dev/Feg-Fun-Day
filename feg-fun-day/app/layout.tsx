import type { Metadata } from "next";
import { Josefin_Sans, Great_Vibes } from "next/font/google";
import "./globals.css";

const josefin = Josefin_Sans({ variable: "--font-josefin", subsets: ["latin"] });
const vibes = Great_Vibes({ variable: "--font-vibes", subsets: ["latin"], weight: "400" });

// Title/description shown in the browser tab and in link previews when the link is shared
export const metadata: Metadata = {
  title: "FEGNO CHRISTMAS",
  description: "Let's enjoy every moment!",
  openGraph: {
    title: "FEGNO CHRISTMAS",
    description: "Let's enjoy every moment!",
    siteName: "FEGNO CHRISTMAS",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${josefin.variable} ${vibes.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
