import type { Metadata, Viewport } from "next";
import { Azeret_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://wayforward.vercel.app"
  ),
  title: {
    default: "WayForward — Career Roadmaps for Nigerian Students",
    template: "%s | WayForward",
  },
  description:
    "Discover realistic Nigerian and remote career paths from your university course, with verified statutory guidance and free skill roadmaps. Starting with UNILAG.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111312",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${schibsted.variable} ${azeretMono.variable}`}>
      <body className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
