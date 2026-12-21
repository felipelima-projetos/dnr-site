"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CAPITULOS, DEMAIS_AREAS } from "@/data/atuacao";
import { gsap, MOVIMENTO, useGSAP } from "@/lib/gsap";

export function Atuacao() {
  const raiz = useRef<HTMLElement>(null);
  const [aberta, setAberta] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(raiz);
      // No desktop, a imagem fica presa e troca a cada capítulo.
      mm.add(`(min-width: 901px) and ${MOVIMENTO}`, () => {
        const camadas = gsap.utils.toArray<HTMLElement>(".at__camada", raiz.current);
        const capitulos = gsap.utils.toArray<HTMLElement>(".at__cap", raiz.current);
        capitulos.forEach((cap, i) => {
          if (i > 0) {
            gsap
              .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: cap, start: "top 85%", end: "top 25%", scrub: 0.4 } })
              .fromTo(camadas[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
              .fromTo(camadas[i].querySelector("img"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0.18)
              .fromTo(camadas[i].querySelector("img"), { scale: 1.3 }, { scale: 1 }, 0);
          }
          gsap.from(cap.querySelectorAll(".at__frentes li"), {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: cap.querySelector(".at__frentes"), start: "top 85%" },
          });
        });
      });
    },
    { scope: raiz },
  );

  return (
    <section className="at" id="atuacao" ref={raiz}>
      <div className="caixa">
        <h2 className="at__titulo mv-linhas">Onde a decisão empresarial encontra o Direito</h2>

        <div className="at__cena">
          <div className="at__palco" aria-hidden>
            {CAPITULOS.map((c) => (
              <div className="at__camada" key={c.id}>
                <Image src={c.imagem} alt="" fill sizes="(max-width: 900px) 1px, 42vw" />
              </div>
            ))}
          </div>
          <div className="at__caps">
            {CAPITULOS.map((c, i) => (
              <article className="at__cap" key={c.id}>
                <figure className="at__figura mv-mascara">
                  <Image src={c.imagem} alt={c.alt} fill sizes="(max-width: 900px) 100vw, 1px" />
                </figure>
                <h3>
                  <span aria-hidden>{i + 1}</span>
                  {c.nome}
                </h3>
                <p className="at__texto">{c.texto}</p>
                <ul className="at__frentes">
                  {c.frentes.map((f) => (
                    <li key={f.nome}>
                      <strong>{f.nome}</strong>
                      <p>{f.texto}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="at__demais">
          <h3 className="at__demais-titulo">Também atuamos em</h3>
          <ul>
            {DEMAIS_AREAS.map((a, i) => (
              <li key={a.nome} className={aberta === i ? "aberta" : ""}>
                <h4>
                  <button aria-expanded={aberta === i} aria-controls={`area-${i}`} onClick={() => setAberta(aberta === i ? null : i)}>
                    <span aria-hidden>{i + 1 + CAPITULOS.length}</span>
                    {a.nome}
                    <i aria-hidden />
                  </button>
                </h4>
                <div className="at__dobra" id={`area-${i}`}>
                  <p>{a.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
