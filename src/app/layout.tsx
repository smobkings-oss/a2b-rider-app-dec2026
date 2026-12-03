import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A2B Rides | HopRide - Instant & Scheduled Rides",
  description: "Premium rides in NW Ohio. Hop on instantly or schedule ahead. Better pay for drivers. Local to Toledo and beyond.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <header className="border-b border-gold/30 bg-black/90 backdrop-blur sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold holographic">
              A2B Rides
            </Link>
            <nav className="flex gap-6 text-sm">
              <Link href="/" className="hover:text-gold transition">Home</Link>
              <Link href="/book" className="hover:text-gold transition">Book Ride</Link>
              <Link href="/rides" className="hover:text-gold transition">My Rides</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gold/30 py-6 text-center text-sm text-gray-400">
          <p>A2B Rides / HopRide • Premium local rides • NW Ohio focused • Driver-first</p>
          <p className="mt-1">© {new Date().getFullYear()} A2B Rides. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
