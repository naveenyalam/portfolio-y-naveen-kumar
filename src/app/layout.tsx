import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Y. Naveen Kumar | Frontend Developer Portfolio",
  description:
    "Frontend Developer passionate about crafting immersive, high-performance, and visually stunning digital experiences. Skilled in React.js, Next.js, TypeScript, Tailwind CSS, and modern web technologies.",
  keywords: [
    "Frontend Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "Y. Naveen Kumar",
    "Web Developer",
    "UI/UX",
  ],
  authors: [{ name: "Y. Naveen Kumar" }],
  creator: "Y. Naveen Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Y. Naveen Kumar | Frontend Developer Portfolio",
    description:
      "Crafting immersive, high-performance digital experiences with modern web technologies.",
    siteName: "Y. Naveen Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Y. Naveen Kumar | Frontend Developer Portfolio",
    description:
      "Crafting immersive, high-performance digital experiences with modern web technologies.",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
