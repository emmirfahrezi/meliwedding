import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Montserrat, Alex_Brush } from "next/font/google";
import "./globals.css";
import { WEDDING_DATA } from "../utils/weddingData";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://meliwedding.vercel.app"
  ),
  title: `The Wedding of ${WEDDING_DATA.coupleShort}`,
  description: `Undangan Pernikahan ${WEDDING_DATA.coupleShort} — Save the Date, ${WEDDING_DATA.events.akad.dayDate}`,
  openGraph: {
    title: `The Wedding of ${WEDDING_DATA.coupleShort}`,
    description: `Undangan Pernikahan ${WEDDING_DATA.coupleShort} — Save the Date, ${WEDDING_DATA.events.akad.dayDate}`,
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico?v=2", sizes: "any" },
    ],
    shortcut: ["/favicon.ico?v=2"],
    apple: [{ url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${cinzel.variable} ${cormorant.variable} ${montserrat.variable} ${alexBrush.variable} antialiased overflow-x-clip`}
    >
      <body className="min-h-dvh bg-[#1c1510] text-[#3a281a] flex flex-col font-montserrat overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
