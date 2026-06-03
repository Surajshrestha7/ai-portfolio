import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import PortfolioClient from "@/components/PortfolioClient";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Suraz Shrestha — Full Stack Developer & Figma Designer",
  description:
    "Portfolio of Suraz Shrestha — Full Stack Developer and Figma Designer. Building immersive web applications, design systems, and interactive 3D experiences.",
  keywords: [
    "Suraz Shrestha",
    "Full Stack Developer",
    "Figma Designer",
    "Next.js",
    "React",
    "Three.js",
    "Web Developer",
    "UI/UX Designer",
  ],
  authors: [{ name: "Suraz Shrestha" }],
  openGraph: {
    title: "Suraz Shrestha — Full Stack Developer & Figma Designer",
    description:
      "Building immersive digital experiences at the intersection of code and design.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suraz Shrestha — Full Stack Developer & Figma Designer",
    description:
      "Building immersive digital experiences at the intersection of code and design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
