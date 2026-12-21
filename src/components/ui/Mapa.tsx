"use client";

import { useState } from "react";
import { MAPA_EMBED, MAPA_LINK } from "@/data/site";
import { Seta } from "./Seta";

/** O Google Maps só é carregado quando a pessoa pede. */
export function Mapa() {
  const [visivel, setVisivel] = useState(false);
  return (
    <div className="mapa">
      <div className="mapa__acoes">
        <button className="elo" aria-expanded={visivel} onClick={() => setVisivel((v) => !v)}>
          {visivel ? "Fechar o mapa" : "Ver no mapa"}
        </button>
        <a className="elo" href={MAPA_LINK} target="_blank" rel="noopener noreferrer">
          Abrir no Google Maps <Seta externa />
        </a>
      </div>
      {visivel && <iframe src={MAPA_EMBED} title="Mapa: Office Plaza Business Center, Aldeota, Fortaleza" referrerPolicy="no-referrer-when-downgrade" />}
    </div>
  );
}
