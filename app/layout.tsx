import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Confeitaria de Bolos — Bolos feitos com carinho",
  description: "Encomende seu bolo personalizado para qualquer ocasião. Orçamento pelo WhatsApp.",
  openGraph: {
    title: "Confeitaria de Bolos — Bolos feitos com carinho",
    description: "Encomende seu bolo personalizado para qualquer ocasião.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body className="antialiased min-h-screen bg-creme-100 text-rosa-900 selection:bg-rosa-200 selection:text-rosa-900">
        {children}
      </body>
    </html>
  );
}