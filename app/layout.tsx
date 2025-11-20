import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import ScrollTop from "@/components/scrollup";
import AOSClient from "@/components/AOSClient";
;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mizzaminu Ventures",
  description: "Style Meets Nature",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased text-slate-900 bg-white"
      >
         <AOSClient />
        <Navbar />
        <main> {children} </main>
        <footer className="mt-12">
          <div className="text-center py-6 bg-black text-white">© 2025 Mizzaminu Ventures</div>
        </footer>
         <ScrollTop />
      </body>
    </html>
  );
}
