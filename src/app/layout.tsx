import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { InlineScript } from "@/components/sites/showlanka/inline-script";
import { preloaderScript } from "@/components/sites/showlanka/preloader-script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  // Only the admin uses this font, so public pages should not download it up front.
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Only the admin uses this font, so public pages should not download it up front.
  preload: false,
});

export const metadata: Metadata = {
  title: "Show Lanka Tours | Plan Your Sri Lanka Holiday With Local Travel Experts",
  description: "Local Sri Lanka tour operator since 2002. Private, family and small-group tours with your own chauffeur guide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Page scripts may tag <html> before hydration (e.g. the showlanka preloader).
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Browser extensions (Grammarly, ColorZilla, …) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <InlineScript id="sl-preloader" code={preloaderScript} />
        {children}
      </body>
    </html>
  );
}
