import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UK Elite International School | Where Future Leaders Are Shaped",
  description:
    "UK Elite International School — a prestigious British international school offering Cambridge Curriculum, A-Levels, and IB programmes. Nurturing academic brilliance, character, and global citizenship.",
  keywords: [
    "UK international school",
    "British school",
    "Cambridge curriculum",
    "A-Levels",
    "IB programme",
    "international education",
    "private school UK",
  ],
  openGraph: {
    title: "UK Elite International School",
    description: "Where Future Leaders Are Shaped",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${dmSans.variable} ${spaceMono.variable} font-dm-sans antialiased bg-primary text-foreground`}
      >
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
