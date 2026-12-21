import type { Metadata } from "next";
import { Suspense } from "react";
import { Indice, IndiceEstatico } from "@/components/sections/Indice";
import { listarArtigos } from "@/lib/caderno";

export const metadata: Metadata = {
  title: "Caderno DNR",
  description: "Artigos da DNR sobre Direito Tributário, Direito Empresarial, legislação e gestão de empresas.",
  alternates: { canonical: "/caderno" },
};

export default function PaginaCaderno() {
  const artigos = listarArtigos();
  return (
    <div className="ix caixa">
      <h1 className="cd__nome">Caderno DNR</h1>
      <Suspense fallback={<IndiceEstatico artigos={artigos} />}>
        <Indice artigos={artigos} />
      </Suspense>
    </div>
  );
}
