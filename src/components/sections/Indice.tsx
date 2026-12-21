"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIAS, type CategoriaId } from "@/data/categorias";
import type { Artigo } from "@/lib/caderno";
import { dataLonga } from "@/lib/data";

export function IndiceEstatico({ artigos, editoria }: { artigos: Artigo[]; editoria?: CategoriaId }) {
  const usadas = (Object.keys(CATEGORIAS) as CategoriaId[]).filter((c) => artigos.some((a) => a.categoria === c));
  const lista = editoria ? artigos.filter((a) => a.categoria === editoria) : artigos;
  return (
    <>
      <nav className="ix__filtros" aria-label="Editorias">
        <Link href="/caderno" scroll={false} aria-current={!editoria ? "true" : undefined}>
          Todas
        </Link>
        {usadas.map((c) => (
          <Link key={c} href={`/caderno?editoria=${c}`} scroll={false} aria-current={editoria === c ? "true" : undefined}>
            {CATEGORIAS[c]}
          </Link>
        ))}
      </nav>
      <ol className="ix__lista">
        {lista.map((a) => (
          <li key={a.slug}>
            <Link href={`/caderno/${a.slug}`}>
              <p className="meta">
                <span>{CATEGORIAS[a.categoria]}</span>
                <time dateTime={a.data}>{dataLonga(a.data)}</time>
              </p>
              <div>
                <h2>{a.titulo}</h2>
                <p>{a.resumo}</p>
              </div>
              <figure>
                <Image src={a.imagem} alt="" fill sizes="(max-width: 900px) 100vw, 260px" />
              </figure>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Indice({ artigos }: { artigos: Artigo[] }) {
  const pedida = useSearchParams().get("editoria");
  const editoria = pedida && Object.hasOwn(CATEGORIAS, pedida) ? (pedida as CategoriaId) : undefined;
  return <IndiceEstatico artigos={artigos} editoria={editoria} />;
}
