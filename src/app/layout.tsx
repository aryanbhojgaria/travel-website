"use client";

import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { ToastProvider } from "@/components/ToastProvider";

const ScrollAirplane = dynamic(() => import("@/components/ScrollAirplane"), { ssr: false });


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

// Metadata cannot be exported from a Client Component. Moving it would require a separate layout file or a Server Component wrapper.
// For the prototype, we can omit it for now or move it to a layout.metadata.ts if needed.


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-[#000000] text-slate-200`}
      >
        <ToastProvider>
          <div className="relative min-h-screen selection:bg-white/20">
            {/* Global Animated Overlays */}
            <ScrollAirplane />

            <div className="fixed inset-0 bg-mesh pointer-events-none z-0 opacity-50" />
            <Navbar />
            <PageTransition>
              <main className="relative z-10">{children}</main>
            </PageTransition>
            <Footer />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
