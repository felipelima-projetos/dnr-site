import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { RolagemSuave } from "@/components/effects/RolagemSuave";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";
import { SITE } from "@/data/site";
import "./globals.css";

const titulos = Newsreader({ subsets: ["latin"], axes: ["opsz"], style: ["normal"], display: "swap", variable: "--f-titulos" });
const textos = Schibsted_Grotesk({ subsets: ["latin"], display: "swap", variable: "--f-textos" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "DNR Sociedade de Advogados | Direito Empresarial e Tributário em Fortaleza", template: "%s | DNR Sociedade de Advogados" },
  description: SITE.descricao,
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE.nome, title: SITE.nome, description: SITE.descricao, locale: "pt_BR", type: "website", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1b1b1c" };

export default function LayoutRaiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulos.variable} ${textos.variable}`}>
      <body suppressHydrationWarning>
        <a className="pular" href="#conteudo">
          Ir para o conteúdo
        </a>
        <RolagemSuave />
        <Cabecalho />
        <main id="conteudo">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
