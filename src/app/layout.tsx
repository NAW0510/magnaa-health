import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maagna - Cek Tanggal Konsumsi",
  description: "Cek tanggal konsumsi terbaik produk Maagna Gummy Anti-Maag berdasarkan kode batch kemasan",
  keywords: "maagna, gummy, anti-maag, tanggal kadaluwarsa, cek produk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50">{children}</body>
    </html>
  );
}
