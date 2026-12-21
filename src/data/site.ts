/** Dados institucionais. Fonte: dnrconsultoria.com.br e canais oficiais (dez/2026). */
export const SITE = {
  nome: "DNR Sociedade de Advogados",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dnrconsultoria.com.br",
  descricao:
    "Advocacia empresarial e tributária em Fortaleza, com atuação em todo o país. Uma trajetória iniciada em 1993.",
  telefone: { texto: "(85) 3257.7977", href: "tel:+558532577977" },
  whatsapp: { texto: "(85) 99604.4722", numero: "5585996044722" },
  instagram: { texto: "@dnr_advogados", href: "https://www.instagram.com/dnr_advogados/" },
  endereco: {
    edificio: "Office Plaza Business Center",
    rua: "Rua Vicente Linhares, 500",
    bairro: "Aldeota",
    cidade: "Fortaleza",
    uf: "CE",
    cep: "60135-270",
  },
} as const;

const buscaMapa = encodeURIComponent("Office Plaza Business Center, Rua Vicente Linhares, 500, Aldeota, Fortaleza - CE");
export const MAPA_LINK = `https://www.google.com/maps/search/?api=1&query=${buscaMapa}`;
export const MAPA_EMBED = `https://maps.google.com/maps?q=${buscaMapa}&z=16&output=embed`;

export const linkWhatsApp = (texto: string) =>
  `https://wa.me/${SITE.whatsapp.numero}?text=${encodeURIComponent(texto)}`;

export const NAV = [
  { rotulo: "Escritório", href: "/#escritorio" },
  { rotulo: "Atuação", href: "/#atuacao" },
  { rotulo: "Equipe", href: "/#equipe" },
  { rotulo: "Caderno", href: "/#caderno" },
  { rotulo: "Contato", href: "/#contato" },
];

export const LINKS_UTEIS = [
  { rotulo: "Legislação federal (Planalto)", href: "https://www4.planalto.gov.br/legislacao" },
  { rotulo: "Supremo Tribunal Federal", href: "https://portal.stf.jus.br/" },
  { rotulo: "Superior Tribunal de Justiça", href: "https://www.stj.jus.br/" },
  { rotulo: "TRF da 5ª Região", href: "https://www.trf5.jus.br/" },
  { rotulo: "Justiça Federal no Ceará", href: "https://www.jfce.jus.br/" },
  { rotulo: "Tribunal de Justiça do Ceará", href: "https://www.tjce.jus.br/" },
  { rotulo: "OAB Ceará", href: "https://oabce.org.br/" },
  { rotulo: "Receita Federal", href: "https://www.gov.br/receitafederal/pt-br" },
  { rotulo: "Sefaz Ceará", href: "https://www.sefaz.ce.gov.br/" },
  { rotulo: "Sefin Fortaleza", href: "https://www.sefin.fortaleza.ce.gov.br/" },
  { rotulo: "CRC Ceará", href: "https://www.crc-ce.org.br/" },
];
