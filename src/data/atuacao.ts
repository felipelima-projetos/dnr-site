export interface Capitulo {
  id: string;
  nome: string;
  texto: string;
  frentes: { nome: string; texto: string }[];
  imagem: string;
  alt: string;
}

/** Áreas centrais, apresentadas em capítulos. */
export const CAPITULOS: Capitulo[] = [
  {
    id: "tributario",
    nome: "Direito Tributário",
    texto:
      "É a área em que a DNR atua em maior escala, da consultoria à defesa, nas esferas municipal, estadual e federal.",
    frentes: [
      { nome: "Gestão de passivos tributários", texto: "Administração de grandes passivos, com parcerias consolidadas em todo o território nacional." },
      { nome: "Planejamento tributário", texto: "Estudo da carga e da estrutura da empresa antes que a obrigação vire urgência." },
      { nome: "Contencioso administrativo e judicial", texto: "Defesa em autos de infração e representação do contribuinte nas duas vias." },
    ],
    imagem: "/images/escada-luz.webp",
    alt: "Escada de concreto com luz indireta na lateral",
  },
  {
    id: "empresarial",
    nome: "Direito Empresarial",
    texto:
      "Assessoria a empresas e sócios nas decisões que definem o negócio: como ele se organiza, contrata, cresce e se protege.",
    frentes: [
      { nome: "Direito societário", texto: "Relações entre sócios, reorganizações e alterações contratuais." },
      { nome: "Propriedade industrial e títulos de crédito", texto: "Proteção de ativos e segurança nas operações comerciais." },
      { nome: "Direito falimentar", texto: "Atuação em situações de crise e insolvência empresarial." },
    ],
    imagem: "/images/torres-ambar.webp",
    alt: "Fachadas de vidro âmbar vistas de baixo para cima",
  },
  {
    id: "consultoria",
    nome: "Consultoria Empresarial",
    texto:
      "Para empresas que precisam de um jurídico completo sem mantê-lo internamente. A DNR assume os litígios e orienta as relações comerciais.",
    frentes: [
      { nome: "Terceirização de departamento jurídico", texto: "Cobertura integral das demandas da pessoa jurídica, com profissionais dedicados a cada segmento." },
      { nome: "Assessoria jurídica empresarial", texto: "Consultoria contínua e direcionamento comercial para relações mercantis mais seguras." },
    ],
    imagem: "/images/sala-reuniao.webp",
    alt: "Mesa de reunião longa diante de janelas amplas",
  },
];

/** Demais áreas efetivamente oferecidas pelo escritório. */
export const DEMAIS_AREAS = [
  { nome: "Direito do Trabalho", texto: "Atuação voltada a reduzir contingências trabalhistas e a defender a empresa em reclamações." },
  { nome: "Direito Imobiliário", texto: "Condução de questões imobiliárias em busca da solução mais rápida e menos onerosa para o cliente." },
  { nome: "Arbitragem", texto: "Atuação em câmaras e tribunais arbitrais no Ceará. A equipe conta com um árbitro atuante no setor." },
  { nome: "Direito Civil", texto: "Obrigações, contratos, família, direitos reais, sucessões, direitos autorais e responsabilidade civil." },
  { nome: "Direito Penal", texto: "Defesa técnica dos interesses do cliente em matéria criminal." },
];

export const DIFERENCIAIS = [
  { nome: "Experiência acumulada", texto: "Mais de três décadas dedicadas ao atendimento de empresas e empresários." },
  { nome: "Conhecimento técnico", texto: "Formação em Direito, Contabilidade e Tributação reunida na mesma equipe." },
  { nome: "Atendimento personalizado", texto: "Contato próximo, presencial ou por videoconferência, com privacidade." },
  { nome: "Visão empresarial", texto: "Antes da solução jurídica, a compreensão do negócio e do que está em jogo." },
  { nome: "Relações duradouras", texto: "Muitos clientes permanecem com o escritório há décadas." },
  { nome: "Alcance nacional", texto: "Rede de correspondentes e parceiros em todo o território brasileiro." },
];
