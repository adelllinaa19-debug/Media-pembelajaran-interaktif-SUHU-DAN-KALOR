import type { Metadata, Viewport } from "next";
import { Press_Start_2P, Inter, Lora } from "next/font/google";
import "./globals.css";

// 1. Inisialisasi Font Piksel 8-bit untuk Judul dan Elemen Retro
const pressStart2P = Press_Start_2P({ 
  weight: "400", 
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

// 2. Inisialisasi Font Modern (Inter) untuk Keterbacaan Materi Sains
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// 3. Inisialisasi Font Lora untuk teks-teks pendukung yang elegan
const lora = Lora({ 
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

// 4. Konfigurasi Metadata Epik (Mendukung SEO dan Link Share)
export const metadata: Metadata = {
  title: "Science Dungeon Chronicle",
  description: "Sebuah RPG Edukasi Interaktif! Taklukkan monster, pecahkan teka-teki, dan jadilah Alkemis Sains terkuat di penjuru galaksi.",
  keywords: ["Game Edukasi", "IPA", "RPG", "Belajar Interaktif", "Sains", "Alkimia"],
  authors: [{ name: "Pahlawan Sains" }],
};

// Konfigurasi warna tema browser
export const viewport: Viewport = {
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${pressStart2P.variable} ${inter.variable} ${lora.variable}`}>
      <body 
        // Menggabungkan kelas font, warna latar dasar, dan efek seleksi teks global
        className={`font-sans bg-slate-950 text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-900`}
      >
        {/* Kontainer utama yang membungkus seluruh game (page.tsx) */}
        <main className="min-h-screen w-full flex flex-col relative overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}