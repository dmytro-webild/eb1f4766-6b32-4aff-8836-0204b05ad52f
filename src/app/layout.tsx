import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'BETMASTER: Elite Sports Betting Analytics',
  description: 'Unlock winning predictions with BETMASTER, the #1 sports betting analytics platform in the Balkans. Featuring 56 experts, top 3 tipsters in Europe, and exclusive Telegram access.',
  keywords: ["BETMASTER, sports betting, analytics, tipster, Balkans, Europe, elite betting, fixed matches, premium predictions, Telegram, winning slips"],
  openGraph: {
    "title": "BETMASTER: Elite Sports Betting Analytics",
    "description": "Unlock winning predictions with BETMASTER, the #1 sports betting analytics platform in the Balkans. Featuring 56 experts, top 3 tipsters in Europe, and exclusive Telegram access.",
    "url": "https://www.betmaster.com",
    "siteName": "BETMASTER",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/golden-sky-cloud-background_1017-3389.jpg",
        "alt": "BETMASTER Luxury Sports Analytics Dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "BETMASTER: Elite Sports Betting Analytics",
    "description": "Unlock winning predictions with BETMASTER, the #1 sports betting analytics platform in the Balkans. Featuring 56 experts, top 3 tipsters in Europe, and exclusive Telegram access.",
    "images": [
      "http://img.b2bpic.net/free-photo/golden-sky-cloud-background_1017-3389.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
