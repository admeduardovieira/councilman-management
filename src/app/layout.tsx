import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Councilman Management — De reclamação a projeto",
  description:
    "Receba reclamações da população de Três Rios, organize as demandas e as converta em projetos legislativos. Legitimidade da pauta vem do fluxo contínuo de escuta da comunidade.",
  metadataBase: new URL("https://councilman-management.vercel.app"),
  openGraph: {
    title: "Councilman Management — De reclamação a projeto",
    description:
      "Receba reclamações da população de Três Rios, organize as demandas e as converta em projetos legislativos.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-6">{children}</main>
        <footer className="border-t border-border mt-auto py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground text-xs font-semibold">
                  CM
                </span>
                <span className="font-semibold text-foreground">Councilman Management</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-md">
                Plataforma para vereadores de Três Rios: coleta demandas reais da comunidade e as
                vincula a propostas legislativas. Fonte perene de pautas para o mandato.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
