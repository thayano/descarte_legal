import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "O Guia do Lixo Eletrônico | Tecnologia com Consciência",
  description: "Entenda os riscos do lixo eletrônico para a saúde e o meio ambiente, e saiba exatamente como e onde descartar esses materiais de forma segura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${inter.variable} ${outfit.variable} scroll-smooth antialiased`}>
      <body className="font-sans min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-500/30">
        {children}
      </body>
    </html>
  );
}
