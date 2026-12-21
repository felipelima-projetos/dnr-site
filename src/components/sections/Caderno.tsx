import Image from "next/image";
import Link from "next/link";
import { Seta } from "@/components/ui/Seta";
import { CATEGORIAS, type CategoriaId } from "@/data/categorias";
import type { Artigo } from "@/lib/caderno";
import { dataLonga } from "@/lib/data";

function Meta({ a }: { a: Artigo }) {
  return (
    <p className="meta">
      <span>{CATEGORIAS[a.categoria]}</span>
      <time dateTime={a.data}>{dataLonga(a.data)}</time>
    </p>
  );
}

/** Capa do Caderno: manchete, coluna de chamadas e pé de página. */
export function Caderno({ artigos }: { artigos: Artigo[] }) {
  const manchete = artigos.find((a) => a.destaque) ?? artigos[0];
  const resto = artigos.filter((a) => a !== manchete);
  const coluna = resto.slice(0, 3);
  const [larga, ...pe] = resto.slice(3, 6);
  const usadas = (Object.keys(CATEGORIAS) as CategoriaId[]).filter((c) => artigos.some((a) => a.categoria === c));

  return (
    <section className="cd" id="caderno">
      <div className="caixa">
        <header className="cd__topo">
          <h2 className="cd__nome mv-linhas">Caderno DNR</h2>
          <div className="cd__faixa">
            <p>Tributos, empresas e legislação, explicados para quem administra.</p>
            <nav aria-label="Editorias">
              {usadas.map((c) => (
                <Link key={c} href={`/caderno?editoria=${c}`}>
                  {CATEGORIAS[c]}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <div className="cd__capa">
          <article className="cd__manchete">
            <Link href={`/caderno/${manchete.slug}`}>
              <figure className="mv-mascara">
                <Image src={manchete.imagem} alt={manchete.alt} fill sizes="(max-width: 900px) 100vw, 62vw" />
              </figure>
              <Meta a={manchete} />
              <h3>{manchete.titulo}</h3>
              <p className="cd__resumo">{manchete.resumo}</p>
            </Link>
          </article>
          <div className="cd__coluna">
            {coluna.map((a) => (
              <article key={a.slug}>
                <Link href={`/caderno/${a.slug}`}>
                  <Meta a={a} />
                  <h3>{a.titulo}</h3>
                  <p className="cd__resumo">{a.resumo}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {larga && (
          <div className="cd__pe">
            <article className="cd__larga">
              <Link href={`/caderno/${larga.slug}`}>
                <figure className="mv-mascara">
                  <Image src={larga.imagem} alt={larga.alt} fill sizes="(max-width: 900px) 100vw, 34vw" />
                </figure>
                <div>
                  <Meta a={larga} />
                  <h3>{larga.titulo}</h3>
                  <p className="cd__resumo">{larga.resumo}</p>
                </div>
              </Link>
            </article>
            {pe.map((a) => (
              <article className="cd__curta" key={a.slug}>
                <Link href={`/caderno/${a.slug}`}>
                  <Meta a={a} />
                  <h3>{a.titulo}</h3>
                </Link>
              </article>
            ))}
          </div>
        )}

        <Link className="elo" href="/caderno">
          Ver todos os artigos <Seta />
        </Link>
      </div>
    </section>
  );
}
