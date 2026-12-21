"use client";

import { useRef } from "react";
import { DIFERENCIAIS } from "@/data/atuacao";
import { gsap, MOVIMENTO, useGSAP } from "@/lib/gsap";

const UFS = 27;
const COM_ATUACAO = 16;

export function Diferenciais() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(raiz);
      mm.add(MOVIMENTO, () => {
        gsap.utils.toArray<HTMLElement>(".df__item", raiz.current).forEach((item) => {
          // cada item acende ao se aproximar do centro da tela
          gsap.fromTo(item, { opacity: 0.2 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: item, start: "top 88%", end: "top 58%", scrub: true } });
        });
        gsap.from(".df__uf", {
          scaleY: 0,
          transformOrigin: "50% 100%",
          duration: 1,
          stagger: 0.03,
          ease: "expo.out",
          scrollTrigger: { trigger: ".df__ufs", start: "top 85%" },
        });
      });
    },
    { scope: raiz },
  );

  return (
    <section className="df" ref={raiz} aria-labelledby="df-titulo">
      <div className="caixa">
        <h2 className="titulo mv-linhas" id="df-titulo">
          O que sustenta a confiança
        </h2>
        <ul className="df__lista">
          {DIFERENCIAIS.map((d) => (
            <li className="df__item" key={d.nome}>
              <h3>{d.nome}</h3>
              <p>{d.texto}</p>
            </li>
          ))}
        </ul>

      </div>

      <div className="df__brasil">
        <div className="caixa">
          <p className="df__numero">
            16 <small>das 27 unidades da Federação</small>
          </p>
          <div className="df__ufs" aria-hidden>
            {Array.from({ length: UFS }, (_, i) => (
              <span key={i} className={`df__uf${i < COM_ATUACAO ? " df__uf--ativa" : ""}`} />
            ))}
          </div>
          <p className="df__nota">
            Atuação judicial nas cinco regiões do país, com atividades consultivas em outros dois estados. Dado do escritório, dezembro de 2026.
          </p>
        </div>
      </div>
    </section>
  );
}
