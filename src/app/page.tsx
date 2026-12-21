import { Movimento } from "@/components/effects/Movimento";
import { Abertura } from "@/components/sections/Abertura";
import { Atuacao } from "@/components/sections/Atuacao";
import { Caderno } from "@/components/sections/Caderno";
import { Contato } from "@/components/sections/Contato";
import { Diferenciais } from "@/components/sections/Diferenciais";
import { Equipe } from "@/components/sections/Equipe";
import { Trajetoria } from "@/components/sections/Trajetoria";
import { SITE } from "@/data/site";
import { listarArtigos } from "@/lib/caderno";

const DADOS = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: SITE.nome,
  url: SITE.url,
  telephone: "+55 85 3257-7977",
  foundingDate: "2007",
  image: `${SITE.url}/images/og.jpg`,
  areaServed: "BR",
  sameAs: [SITE.instagram.href],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.endereco.rua}, ${SITE.endereco.bairro}`,
    addressLocality: SITE.endereco.cidade,
    addressRegion: SITE.endereco.uf,
    postalCode: SITE.endereco.cep,
    addressCountry: "BR",
  },
};

export default function Inicio() {
  return (
    <Movimento>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS) }} />
      <Abertura />
      <Trajetoria />
      <Atuacao />
      <Diferenciais />
      <Equipe />
      <Caderno artigos={listarArtigos()} />
      <Contato />
    </Movimento>
  );
}
