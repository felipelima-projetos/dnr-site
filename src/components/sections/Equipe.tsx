"use client";

import Image from "next/image";
import { useState } from "react";
import { EQUIPE } from "@/data/equipe";

/**
 * Desktop: cinco retratos lado a lado; o escolhido se abre e mostra a
 * trajetória. Celular: lista completa, sem nada escondido.
 */
export function Equipe() {
  const [ativo, setAtivo] = useState(1);
  return (
    <section className="eq" id="equipe">
      <div className="caixa">
        <div className="eq__topo">
          <h2 className="titulo mv-linhas">Quem assina o trabalho</h2>
          <p>Direito, contabilidade, auditoria e arbitragem na mesma mesa.</p>
        </div>
        <ul className="eq__fila">
          {EQUIPE.map((p, i) => (
            <li key={p.nome} className={`eq__pessoa${ativo === i ? " eq__pessoa--ativa" : ""}`}>
              <button className="eq__abrir" aria-expanded={ativo === i} aria-controls={`bio-${i}`} aria-label={`Ver trajetória de ${p.nome}`} onClick={() => setAtivo(i)} />
              <div className="eq__retrato">
                <Image src={p.imagem} alt={`Retrato de ${p.nome}`} fill sizes="(max-width: 900px) 40vw, 480px" style={{ objectPosition: p.foco }} />
              </div>
              <div className="eq__bio" id={`bio-${i}`}>
                <div className="eq__bio-dentro">
                  <h3>{p.nome}</h3>
                  <p className="eq__papel">
                    {p.papel}
                    {p.registro && <span>{p.registro}</span>}
                  </p>
                  <div className="eq__texto">
                    {p.bio.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
