import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jornal Hora da Notícia Juruá",
    template: "%s | Jornal Hora da Notícia Juruá",
  },
  description:
    "As últimas notícias de Rodrigues Alves e região, Acre. Política, polícia, esporte, cidade e região.",
  keywords: ["Rodrigues Alves", "notícias", "Acre", "rádio", "jornal"],
  openGraph: {
    siteName: "Jornal Hora da Notícia Juruá",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
