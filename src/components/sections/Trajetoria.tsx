import Image from "next/image";
import { Seta } from "@/components/ui/Seta";
import { MAPA_LINK, SITE } from "@/data/site";

export function Trajetoria() {
  const e = SITE.endereco;
  return (
    <section className="tr" aria-label="Trajetória">
      <div className="caixa">
        <ol className="tr__anos">
          <li>
            <p className="tr__ano mv-linhas">1993</p>
            <div>
              <h3>DNR Consultoria Empresarial</h3>
              <p>A trajetória começa na consultoria, junto a empresas e empresários.</p>
            </div>
          </li>
          <li>
            <p className="tr__ano mv-linhas">2007</p>
            <div>
              <h3>DNR Sociedade de Advogados</h3>
              <p>A experiência acumulada se torna uma sociedade de advogados, pautada por ética, transparência e excelência técnica.</p>
            </div>
          </li>
        </ol>

        <p className="tr__manifesto mv-palavras">
          Mais do que prestar serviços jurídicos, buscamos compreender a realidade e os desafios de cada cliente, com soluções estratégicas, seguras e alinhadas ao seu negócio.
        </p>

        <div className="tr__sede">
          <figure className="mv-mascara">
            <div className="moldura mv-parallax">
              <Image src="/images/dnr-sala-reuniao.webp" alt="Sala de reunião da DNR, com mesa de pedra escura e painéis de madeira" width={1024} height={1570} sizes="(max-width: 900px) 100vw, 46vw" />
            </div>
          </figure>
          <div className="tr__sede-texto">
            <h2 className="titulo mv-linhas">A sede, no centro empresarial da Aldeota</h2>
            <p>O escritório está instalado no {e.edificio}, com ambientes planejados para dar conforto e privacidade ao atendimento.</p>
            <p>
              As salas recebem reuniões presenciais e foram preparadas para encontros por videoconferência, o que permite acompanhar demandas em qualquer parte do país.
            </p>
            <a className="elo" href={MAPA_LINK} target="_blank" rel="noopener noreferrer">
              {e.rua}, {e.bairro} <Seta externa />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
