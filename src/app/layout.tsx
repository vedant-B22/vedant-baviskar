import type { Metadata } from "next";
import {
  Space_Grotesk,
  JetBrains_Mono,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Vedant Baviskar — vedant.os | Portfolio of Worlds",
  description:
    "Vedant Baviskar — Mechatronics student at SSPU, Co-Founder & CEO of Vesa Studios, AI & full-stack builder, and author of The Summer of Seventeen.",
  openGraph: {
    title: "Vedant Baviskar — vedant.os",
    description:
      "A cinematic portfolio of worlds: AI builds, Vesa Studios, hackathons, and The Summer of Seventeen.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#05060b] text-[#eef1f7] selection:bg-[#b6ff3c] selection:text-[#05060b]">
        {children}
      </body>
    </html>
  );
}
