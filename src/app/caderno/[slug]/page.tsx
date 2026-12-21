import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Seta } from "@/components/ui/Seta";
import { CATEGORIAS } from "@/data/categorias";
import { linkWhatsApp } from "@/data/site";
import { listarArtigos } from "@/lib/caderno";
import { dataLonga } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => listarArtigos().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = listarArtigos().find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.titulo,
    description: a.resumo,
    alternates: { canonical: `/caderno/${slug}` },
    openGraph: { type: "article", title: a.titulo, description: a.resumo, publishedTime: a.data, locale: "pt_BR", images: [a.imagem] },
  };
}

export default async function PaginaArtigo({ params }: Props) {
  const { slug } = await params;
  const artigos = listarArtigos();
  const i = artigos.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const a = artigos[i];
  const proximo = artigos[(i + 1) % artigos.length];

  return (
    <article className="mt">
      <header className="mt__topo caixa">
        <p className="meta">
          <Link href={`/caderno?editoria=${a.categoria}`}>{CATEGORIAS[a.categoria]}</Link>
          <time dateTime={a.data}>{dataLonga(a.data)}</time>
        </p>
        <h1>{a.titulo}</h1>
        <p className="mt__resumo">{a.resumo}</p>
      </header>
      <figure className="mt__imagem">
        <Image src={a.imagem} alt={a.alt} fill preload sizes="100vw" />
      </figure>
      <div className="mt__corpo caixa">
        <div className="mt__texto">
          {a.nota && <p className="mt__nota">{a.nota}</p>}
          {a.blocos.map((b, k) =>
            b.tipo === "ul" ? (
              <ul key={k}>
                {b.itens.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : b.tipo === "h2" ? (
              <h2 key={k}>{b.texto}</h2>
            ) : (
              <p key={k}>{b.texto}</p>
            ),
          )}
          <p className="mt__aviso">Conteúdo informativo, válido na data de publicação. Não substitui a análise jurídica do caso concreto.</p>
        </div>
        <aside className="mt__lado">
          <a className="elo" href={linkWhatsApp(`Olá! Li no Caderno DNR o texto "${a.titulo}" e gostaria de conversar sobre o assunto.`)} target="_blank" rel="noopener noreferrer">
            Falar sobre este tema <Seta externa />
          </a>
          {a.instagram && (
            <a className="elo" href={a.instagram} target="_blank" rel="noopener noreferrer">
              Publicação original no Instagram <Seta externa />
            </a>
          )}
        </aside>
      </div>
      <Link className="mt__proximo" href={`/caderno/${proximo.slug}`}>
        <div className="caixa">
          <p>Próxima leitura</p>
          <h2>{proximo.titulo}</h2>
        </div>
      </Link>
    </article>
  );
}
