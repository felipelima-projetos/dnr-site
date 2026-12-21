/**
 * Gera os templates do Elementor e o arquivo de artigos do WordPress a partir
 * dos mesmos dados e textos do site Next.js.
 *
 *   node scripts/gerar-elementor.mjs [https://endereco-do-wordpress]
 *
 * O endereço é usado nas imagens: o Elementor as baixa do plugin dnr-elementor
 * (já instalado no WordPress) para a biblioteca de mídia durante a importação.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CAPITULOS, DEMAIS_AREAS, DIFERENCIAIS } from "../src/data/atuacao.ts";
import { CATEGORIAS } from "../src/data/categorias.ts";
import { EQUIPE } from "../src/data/equipe.ts";
import { LINKS_UTEIS, linkWhatsApp, MAPA_LINK, SITE } from "../src/data/site.ts";

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SAIDA = path.join(RAIZ, "EXPORT_ELEMENTOR_DNR");
const WP = (process.argv[2] || "https://dnrconsultoria.com.br").replace(/\/+$/, "");
const img = (arquivo) => `${WP}/wp-content/plugins/dnr-elementor/img/${path.basename(arquivo)}`;

/* ── Paleta e tipografia (iguais às do site) ─────────────────── */
const COR = { grafite: "#1B1B1C", papel: "#F1F1EE", mineral: "#DFDFDA", cinza: "#5E5E5B", cinzaClaro: "#A9A9A4", nogueira: "#2A1A12", bronze: "#86651F", ouro: "#C9A24A" };
const SECAO = "clamp(96px, 13vw, 208px)";
const MARGEM = "clamp(20px, 4.2vw, 72px)";

/* ── Construtores de elementos ───────────────────────────────── */
let semente = 0;
// Identificadores estáveis: gerar de novo não muda os arquivos sem motivo.
const id = () => crypto.createHash("md5").update(`dnr-${semente++}`).digest("hex").slice(0, 7);
const tam = (v) => ({ unit: "custom", size: v, sizes: [] });
const caixa4 = (top, right, bottom, left) => ({ unit: "custom", top, right, bottom, left, isLinked: false });

const tipo = (familia, tamanho, { peso = "400", altura = 1.6, espaco } = {}) => ({
  typography_typography: "custom",
  typography_font_family: familia === "titulos" ? "Newsreader" : "Schibsted Grotesk",
  typography_font_size: tam(tamanho),
  typography_font_weight: peso,
  typography_line_height: { unit: "em", size: altura, sizes: [] },
  ...(espaco ? { typography_letter_spacing: { unit: "em", size: espaco, sizes: [] } } : {}),
});

const bloco = (settings, elements = []) => ({
  id: id(),
  elType: "container",
  isInner: false,
  settings: { content_width: "full", flex_direction: "column", flex_gap: { unit: "px", column: "0", row: "0", isLinked: true }, padding: caixa4("0px", "0px", "0px", "0px"), ...settings },
  elements,
});
const widget = (widgetType, settings) => ({ id: id(), elType: "widget", widgetType, isInner: false, settings, elements: [] });

const secao = (classe, cor, elements, extra = {}) =>
  bloco({ css_classes: classe, html_tag: "section", background_background: "classic", background_color: cor, padding: caixa4(SECAO, MARGEM, SECAO, MARGEM), ...extra }, elements);

const titulo = (title, tag, cor, fonte, classe = "") => widget("heading", { title, header_size: tag, title_color: cor, _css_classes: classe, ...fonte });
const texto = (html, cor, { tamanho = "17px", classe = "", altura = 1.6, familia = "textos" } = {}) =>
  widget("text-editor", { editor: html, text_color: cor, _css_classes: classe, ...tipo(familia, tamanho, { altura }) });
const imagem = (arquivo, alt, classe) => widget("image", { image: { url: img(arquivo), id: "", alt, source: "library" }, image_size: "full", _css_classes: classe });
const elo = (rotulo, url, cor, externo = false) =>
  widget("button", { text: rotulo, link: { url, is_external: externo ? "on" : "", nofollow: "", custom_attributes: "" }, button_text_color: cor, background_color: "#00000000", _css_classes: "dnr-elo", ...tipo("textos", "17px", { peso: "500" }) });
const p = (...t) => t.map((x) => `<p>${x}</p>`).join("");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const T = {
  grande: tipo("titulos", "clamp(42px, 7vw, 124px)", { peso: "300", altura: 0.98, espaco: -0.035 }),
  secao: tipo("titulos", "clamp(38px, 5vw, 84px)", { altura: 1.02, espaco: -0.025 }),
  capitulo: tipo("titulos", "clamp(38px, 4.4vw, 76px)", { altura: 1, espaco: -0.03 }),
  menor: tipo("titulos", "clamp(24px, 1.9vw, 32px)", { altura: 1.15 }),
};

/* ── Artigos do Caderno ──────────────────────────────────────── */
const PASTA = path.join(RAIZ, "content", "caderno");
const artigos = fs
  .readdirSync(PASTA)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const [, topo, corpo] = fs.readFileSync(path.join(PASTA, f), "utf8").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const campos = Object.fromEntries(topo.split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
    return { ...campos, slug: f.replace(/\.md$/, ""), corpo: corpo.trim() };
  })
  .sort((a, b) => b.data.localeCompare(a.data));
const dataLonga = (iso) => new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

/* ── Seções ──────────────────────────────────────────────────── */
const e = SITE.endereco;
const enderecoHtml = `${e.edificio}<br>${e.rua}, ${e.bairro}<br>${e.cidade}/${e.uf}, CEP ${e.cep}`;

const SECOES = {
  "01-abertura": () =>
    bloco({ css_classes: "dnr-ab", html_tag: "section", background_background: "classic", background_color: COR.papel, _element_id: "escritorio" }, [
      bloco({ css_classes: "dnr-ab__palco" }, [
        bloco({ css_classes: "dnr-ab__moldura" }, [
          imagem("fachada-curva.webp", "", "dnr-ab__fachada"),
          imagem("dnr-recepcao.webp", "Recepção da DNR em Fortaleza: logotipo em metal sobre painel de madeira", "dnr-ab__dentro"),
        ]),
        bloco({ css_classes: "dnr-ab__copia" }, [
          titulo("Direito para<br>quem decide.", "h1", COR.papel, tipo("titulos", "clamp(54px, 11.6vw, 232px)", { peso: "300", altura: 0.9, espaco: -0.045 }), "dnr-ab__titulo"),
          texto(p("Advocacia empresarial e tributária em Fortaleza, com atuação em todo o país. Estratégia jurídica e segurança para decisões."), COR.papel, { classe: "dnr-ab__sub" }),
        ]),
        bloco({ css_classes: "dnr-ab__escritorio" }, [
          titulo("Três décadas ao lado de empresas e empresários.", "h2", COR.grafite, tipo("titulos", "clamp(31px, 5.2vw, 96px)", { altura: 0.98, espaco: -0.03 })),
          texto(
            p(
              "A DNR nasceu da consultoria empresarial. Por isso, antes de responder à pergunta jurídica, procura entender o negócio que está por trás dela.",
              "Com sede em Fortaleza, o escritório reúne uma carteira diversificada de clientes, de diferentes segmentos e estados. Muitos permanecem conosco há décadas.",
            ),
            COR.grafite,
          ),
        ]),
      ]),
    ]),

  "02-trajetoria": () => {
    const ano = (n, nome, t, classe) =>
      bloco({ css_classes: `dnr-ano ${classe}` }, [
        titulo(n, "div", COR.grafite, tipo("titulos", "clamp(140px, 21vw, 400px)", { peso: "300", altura: 0.86, espaco: -0.06 }), "mv-linhas"),
        bloco({ css_classes: "dnr-ano__texto" }, [titulo(nome, "h3", COR.grafite, T.menor), texto(p(t), COR.cinza)]),
      ]);
    return secao("dnr-tr", COR.papel, [
      ano("1993", "DNR Consultoria Empresarial", "A trajetória começa na consultoria, junto a empresas e empresários.", ""),
      ano("2007", "DNR Sociedade de Advogados", "A experiência acumulada se torna uma sociedade de advogados, pautada por ética, transparência e excelência técnica.", "dnr-ano--fim"),
      titulo("Mais do que prestar serviços jurídicos, buscamos compreender a realidade e os desafios de cada cliente, com soluções estratégicas, seguras e alinhadas ao seu negócio.", "p", COR.grafite, tipo("titulos", "clamp(30px, 4.3vw, 76px)", { altura: 1.12, espaco: -0.025 }), "dnr-manifesto mv-palavras"),
      bloco({ css_classes: "dnr-sede" }, [
        imagem("dnr-sala-reuniao.webp", "Sala de reunião da DNR, com mesa de pedra escura e painéis de madeira", "dnr-sede__foto mv-mascara"),
        bloco({ css_classes: "dnr-sede__texto", flex_gap: { unit: "px", column: "24", row: "24", isLinked: true } }, [
          titulo("A sede, no centro empresarial da Aldeota", "h2", COR.grafite, T.secao, "mv-linhas"),
          texto(p(`O escritório está instalado no ${e.edificio}, com ambientes planejados para dar conforto e privacidade ao atendimento.`, "As salas recebem reuniões presenciais e foram preparadas para encontros por videoconferência, o que permite acompanhar demandas em qualquer parte do país."), COR.cinza),
          elo(`${e.rua}, ${e.bairro}`, MAPA_LINK, COR.grafite, true),
        ]),
      ]),
    ]);
  },

  "03-atuacao": () =>
    secao(
      "dnr-at",
      COR.grafite,
      [
        titulo("Onde a decisão empresarial encontra o Direito", "h2", COR.papel, T.grande, "dnr-at__titulo mv-linhas"),
        bloco({ css_classes: "dnr-at__cena" }, [
          bloco({ css_classes: "dnr-at__palco" }, CAPITULOS.map((c) => imagem(c.imagem, c.alt, "dnr-at__camada"))),
          bloco(
            { css_classes: "dnr-at__caps" },
            CAPITULOS.map((c, i) =>
              bloco({ css_classes: "dnr-at__cap", html_tag: "article" }, [
                imagem(c.imagem, c.alt, "dnr-at__figura"),
                titulo(String(i + 1), "div", COR.ouro, tipo("titulos", "clamp(88px, 9vw, 164px)", { peso: "300", altura: 0.8, espaco: -0.05 })),
                titulo(c.nome, "h3", COR.papel, T.capitulo),
                texto(p(c.texto), "#D2D2CD", { tamanho: "clamp(18px, 1.3vw, 21px)", classe: "dnr-at__texto", altura: 1.5 }),
                texto(`<ul>${c.frentes.map((f) => `<li><strong>${f.nome}</strong><span>${f.texto}</span></li>`).join("")}</ul>`, COR.cinzaClaro, { classe: "dnr-frentes" }),
              ]),
            ),
          ),
        ]),
        bloco({ css_classes: "dnr-at__demais" }, [
          titulo("Também atuamos em", "h3", COR.papel, tipo("titulos", "clamp(26px, 2.4vw, 40px)", { altura: 1.1 })),
          widget("toggle", {
            tabs: DEMAIS_AREAS.map((a) => ({ _id: id(), tab_title: a.nome, tab_content: p(a.texto) })),
            title_html_tag: "h4",
            selected_icon: { value: "fas fa-plus", library: "fa-solid" },
            selected_active_icon: { value: "fas fa-minus", library: "fa-solid" },
            icon_align: "right",
            border_width: { unit: "px", size: 0, sizes: [] },
            title_color: COR.papel,
            tab_active_color: COR.ouro,
            icon_color: COR.ouro,
            icon_active_color: COR.ouro,
            content_color: COR.cinzaClaro,
            title_typography_typography: "custom",
            title_typography_font_family: "Newsreader",
            title_typography_font_size: tam("clamp(26px, 2.7vw, 44px)"),
            title_typography_font_weight: "400",
            _css_classes: "dnr-areas",
          }),
        ]),
      ],
      { _element_id: "atuacao" },
    ),

  "04-diferenciais": () =>
    secao("dnr-df", COR.papel, [
      titulo("O que sustenta a confiança", "h2", COR.grafite, T.secao, "mv-linhas"),
      bloco(
        { css_classes: "dnr-df__lista" },
        DIFERENCIAIS.map((d) => bloco({ css_classes: "dnr-df__item" }, [titulo(d.nome, "h3", COR.grafite, tipo("titulos", "clamp(38px, 6.6vw, 118px)", { peso: "300", altura: 0.98, espaco: -0.04 })), texto(p(d.texto), COR.grafite)])),
      ),
      bloco({ css_classes: "dnr-br", background_background: "classic", background_color: COR.ouro }, [
        bloco({ css_classes: "dnr-br__numero" }, [titulo("16", "div", COR.grafite, tipo("titulos", "clamp(112px, 15vw, 270px)", { peso: "300", altura: 0.86, espaco: -0.06 })), texto(p("das 27 unidades da Federação"), COR.grafite, { tamanho: "18px" })]),
        widget("html", { html: `<div class="dnr-ufs" aria-hidden="true">${Array.from({ length: 27 }, (_, i) => `<span${i < 16 ? ' class="on"' : ""}></span>`).join("")}</div>`, _css_classes: "dnr-br__barras" }),
        texto(p("Atuação judicial nas cinco regiões do país, com atividades consultivas em outros dois estados. Dado do escritório, dezembro de 2026."), COR.grafite, { tamanho: "16px", classe: "dnr-br__nota" }),
      ]),
    ]),

  "05-equipe": () =>
    secao(
      "dnr-eq",
      COR.mineral,
      [
        bloco({ css_classes: "dnr-eq__topo" }, [titulo("Quem assina o trabalho", "h2", COR.grafite, T.secao, "mv-linhas"), texto(p("Direito, contabilidade, auditoria e arbitragem na mesma mesa."), COR.grafite)]),
        bloco(
          { css_classes: "dnr-eq__fila" },
          EQUIPE.map((x, i) =>
            bloco({ css_classes: `dnr-eq__pessoa${i === 1 ? " ativa" : ""}` }, [
              imagem(x.imagem, `Retrato de ${x.nome}`, "dnr-eq__retrato"),
              bloco({ css_classes: "dnr-eq__bio" }, [
                titulo(x.nome, "h3", COR.grafite, tipo("titulos", "clamp(27px, 2.4vw, 42px)", { altura: 1.06, espaco: -0.02 })),
                texto(p(`<strong>${x.papel}</strong>${x.registro ? ` ${x.registro}` : ""}`), COR.bronze),
                texto(p(...x.bio), COR.grafite, { tamanho: "16px", altura: 1.5, classe: "dnr-eq__texto" }),
              ]),
            ]),
          ),
        ),
      ],
      { _element_id: "equipe" },
    ),

  "06-caderno": () => {
    const meta = (a) => texto(p(`<strong>${CATEGORIAS[a.categoria]}</strong> ${dataLonga(a.data)}`), COR.bronze, { tamanho: "14px", classe: "dnr-meta" });
    const chamada = (a, tag, fonte) => widget("heading", { title: a.titulo, header_size: tag, link: { url: `/${a.slug}/`, is_external: "", nofollow: "" }, title_color: COR.grafite, ...fonte });
    const m = artigos.find((a) => a.destaque === "sim") ?? artigos[0];
    const r = artigos.filter((a) => a !== m);
    const curta = tipo("titulos", "clamp(26px, 2.1vw, 38px)", { altura: 1.08, espaco: -0.02 });
    return secao(
      "dnr-cd",
      COR.papel,
      [
        titulo("Caderno DNR", "h2", COR.grafite, tipo("titulos", "clamp(56px, 15.4vw, 300px)", { peso: "300", altura: 0.9, espaco: -0.055 }), "mv-linhas"),
        texto(p("Tributos, empresas e legislação, explicados para quem administra."), COR.grafite, { tamanho: "16px", classe: "dnr-cd__faixa" }),
        bloco({ css_classes: "dnr-cd__capa" }, [
          bloco({ css_classes: "dnr-cd__manchete", html_tag: "article", flex_gap: { unit: "px", column: "14", row: "14", isLinked: true } }, [
            imagem(m.imagem, m.alt, "dnr-cd__foto mv-mascara"),
            meta(m),
            chamada(m, "h3", tipo("titulos", "clamp(40px, 5.6vw, 100px)", { altura: 0.98, espaco: -0.035 })),
            texto(p(m.resumo), COR.cinza),
          ]),
          bloco({ css_classes: "dnr-cd__coluna" }, r.slice(0, 3).map((a) => bloco({ css_classes: "dnr-cd__nota", html_tag: "article", flex_gap: { unit: "px", column: "10", row: "10", isLinked: true } }, [meta(a), chamada(a, "h3", curta), texto(p(a.resumo), COR.cinza)]))),
        ]),
        bloco({ css_classes: "dnr-cd__pe" }, [
          imagem(r[3].imagem, r[3].alt, "dnr-cd__foto-pe mv-mascara"),
          ...r.slice(3, 6).map((a) => bloco({ css_classes: "dnr-cd__curta", html_tag: "article", flex_gap: { unit: "px", column: "10", row: "10", isLinked: true } }, [meta(a), chamada(a, "h3", curta)])),
        ]),
      ],
      { _element_id: "caderno" },
    );
  },

  "07-contato": () =>
    secao(
      "dnr-ct",
      COR.nogueira,
      [
        bloco({ css_classes: "dnr-ct__grade" }, [
          bloco({ css_classes: "dnr-ct__lado", flex_gap: { unit: "px", column: "28", row: "28", isLinked: true } }, [
            titulo("Vamos conversar antes da decisão.", "h2", COR.papel, tipo("titulos", "clamp(48px, 7.4vw, 132px)", { peso: "300", altura: 0.95, espaco: -0.04 }), "mv-linhas"),
            texto(`<p><a href="${SITE.telefone.href}">${SITE.telefone.texto}</a></p><p><a href="${esc(linkWhatsApp("Olá! Gostaria de falar com a DNR Sociedade de Advogados."))}" target="_blank" rel="noopener">WhatsApp ${SITE.whatsapp.texto}</a></p>`, COR.papel, { tamanho: "clamp(26px, 2.3vw, 38px)", familia: "titulos", altura: 1.3, classe: "dnr-ct__canais" }),
            texto(p(enderecoHtml), COR.papel),
            elo("Abrir no Google Maps", MAPA_LINK, COR.papel, true),
          ]),
          // Widget do Elementor Pro. Destinatário a definir em Ações após o envio > E-mail.
          widget("form", {
            form_name: "Contato DNR",
            form_fields: [
              { _id: id(), custom_id: "nome", field_type: "text", field_label: "Nome", required: "true", width: "100" },
              { _id: id(), custom_id: "contato", field_type: "text", field_label: "E-mail ou telefone", required: "true", width: "100" },
              { _id: id(), custom_id: "mensagem", field_type: "textarea", field_label: "Como podemos ajudar?", required: "true", rows: 4, width: "100" },
            ],
            show_labels: "true",
            mark_required: "",
            button_text: "Enviar mensagem",
            button_width: "100",
            submit_actions: ["email"],
            email_subject: "Contato pelo site",
            email_content: "[all-fields]",
            custom_messages: "yes",
            success_message: "Mensagem enviada. O escritório responderá pelo contato informado.",
            error_message: "Não foi possível enviar agora. Tente pelo telefone ou WhatsApp.",
            required_field_message: "Preencha este campo.",
            label_color: COR.papel,
            field_text_color: COR.papel,
            field_background_color: "#00000000",
            button_background_color: COR.ouro,
            button_text_color: COR.grafite,
            button_border_radius: { unit: "px", top: "0", right: "0", bottom: "0", left: "0", isLinked: true },
            _css_classes: "dnr-form",
          }),
        ]),
      ],
      { _element_id: "contato" },
    ),

  "08-rodape": () =>
    secao(
      "dnr-rod",
      COR.grafite,
      [
        bloco({ css_classes: "dnr-rod__grade" }, [
          bloco({ flex_gap: { unit: "px", column: "24", row: "24", isLinked: true } }, [
            titulo("Advocacia empresarial. Estratégia jurídica. Segurança para decisões.", "p", COR.papel, tipo("titulos", "clamp(26px, 2.4vw, 40px)", { altura: 1.15, espaco: -0.02 }), "dnr-rod__frase"),
            texto(p(enderecoHtml), COR.cinzaClaro),
            texto(p(`<a href="${SITE.telefone.href}">${SITE.telefone.texto}</a> &nbsp; <a href="${SITE.instagram.href}" target="_blank" rel="noopener">${SITE.instagram.texto}</a>`), COR.papel),
          ]),
          bloco({ _element_id: "links-uteis" }, [
            titulo("Links úteis", "h2", COR.ouro, tipo("titulos", "24px", { altura: 1.2 })),
            texto(`<ul>${LINKS_UTEIS.map((l) => `<li><a href="${l.href}" target="_blank" rel="noopener">${l.rotulo}</a></li>`).join("")}</ul>`, COR.cinzaClaro, { tamanho: "16px", classe: "dnr-rod__links" }),
          ]),
        ]),
        imagem("logo-dnr-claro.webp", "DNR Sociedade de Advogados", "dnr-rod__marca"),
        texto(p("© 2026 DNR Sociedade de Advogados. Todos os direitos reservados."), COR.cinzaClaro, { tamanho: "15px" }),
      ],
      { html_tag: "footer", padding: caixa4("clamp(64px, 7vw, 120px)", MARGEM, "28px", MARGEM) },
    ),

  "09-cabecalho": () =>
    bloco({ css_classes: "dnr-cab", html_tag: "header", flex_direction: "row", flex_justify_content: "space-between", flex_align_items: "center", background_background: "classic", background_color: COR.papel, padding: caixa4("14px", MARGEM, "14px", MARGEM) }, [
      imagem("logo-dnr-grafite.webp", "DNR Sociedade de Advogados", "dnr-cab__logo"),
      // Widget do Elementor Pro: escolha o menu criado em Aparência > Menus.
      widget("nav-menu", { layout: "horizontal", pointer: "underline", dropdown: "tablet", full_width: "stretch", toggle: "burger", color_menu_item: COR.grafite, pointer_color_menu_item_hover: COR.ouro, menu_typography_typography: "custom", menu_typography_font_family: "Schibsted Grotesk", menu_typography_font_weight: "500" }),
    ]),
};

/* ── Gravação ────────────────────────────────────────────────── */
const marcarInternos = (els, interno = false) =>
  els.forEach((el) => {
    el.isInner = el.elType === "container" && interno;
    marcarInternos(el.elements, true);
  });
const gravar = (nome, title, type, content, page_settings = []) => {
  marcarInternos(content);
  fs.writeFileSync(path.join(SAIDA, "templates", `${nome}.json`), `${JSON.stringify({ content, page_settings, version: "0.4", title, type }, null, 2)}\n`);
};

for (const [nome, criar] of Object.entries(SECOES)) gravar(nome, `DNR | ${nome.replace(/^\d+-/, "")}`, "container", [criar()]);
const corpo = Object.keys(SECOES).filter((n) => !/rodape|cabecalho/.test(n));
gravar("00-pagina-inicial-completa", "DNR | página inicial completa", "page", corpo.map((n) => SECOES[n]()), { hide_title: "yes", template: "elementor_header_footer" });

/* Artigos como posts, no formato do importador nativo do WordPress. */
const cdata = (s) => `<![CDATA[${s.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
const html = (a) => {
  const blocos = a.corpo.split(/\n\s*\n/).map((b) => {
    const t = b.trim();
    if (t.startsWith("## ")) return `<!-- wp:heading -->\n<h2 class="wp-block-heading">${esc(t.slice(3))}</h2>\n<!-- /wp:heading -->`;
    if (t.startsWith("- ")) return `<!-- wp:list -->\n<ul class="wp-block-list">${t.split("\n").map((l) => `<!-- wp:list-item -->\n<li>${esc(l.replace(/^-\s+/, ""))}</li>\n<!-- /wp:list-item -->`).join("")}</ul>\n<!-- /wp:list -->`;
    return `<!-- wp:paragraph -->\n<p>${esc(t.replace(/\n/g, " "))}</p>\n<!-- /wp:paragraph -->`;
  });
  const par = (t) => `<!-- wp:paragraph -->\n<p>${t}</p>\n<!-- /wp:paragraph -->`;
  if (a.nota) blocos.unshift(par(`<em>${esc(a.nota)}</em>`));
  blocos.push(par("<em>Conteúdo informativo, válido na data de publicação. Não substitui a análise jurídica do caso concreto.</em>"));
  if (a.instagram) blocos.push(par(`<a href="${a.instagram}" target="_blank" rel="noopener">Publicação original no Instagram</a>`));
  return blocos.join("\n\n");
};
const itens = artigos.flatMap((a, i) => {
  const foto = 9100 + i;
  const comum = (titulo, idPost, tipoPost, status, slug) => `<title>${cdata(titulo)}</title><dc:creator>${cdata("dnr")}</dc:creator><wp:post_id>${idPost}</wp:post_id><wp:post_date>${a.data} 09:00:00</wp:post_date><wp:post_date_gmt>${a.data} 12:00:00</wp:post_date_gmt><wp:comment_status>closed</wp:comment_status><wp:ping_status>closed</wp:ping_status><wp:post_name>${slug}</wp:post_name><wp:status>${status}</wp:status><wp:post_parent>0</wp:post_parent><wp:menu_order>0</wp:menu_order><wp:post_type>${tipoPost}</wp:post_type><wp:post_password></wp:post_password><wp:is_sticky>0</wp:is_sticky>`;
  const metaPost = (k, v) => `<wp:postmeta><wp:meta_key>${k}</wp:meta_key><wp:meta_value>${cdata(String(v))}</wp:meta_value></wp:postmeta>`;
  return [
    `<item>${comum(a.alt, foto, "attachment", "inherit", `foto-${a.slug}`)}<content:encoded></content:encoded><excerpt:encoded></excerpt:encoded><wp:attachment_url>${img(a.imagem)}</wp:attachment_url>${metaPost("_wp_attachment_image_alt", a.alt)}</item>`,
    `<item>${comum(a.titulo, 9000 + i, "post", "publish", a.slug)}<content:encoded>${cdata(html(a))}</content:encoded><excerpt:encoded>${cdata(a.resumo)}</excerpt:encoded><category domain="category" nicename="${a.categoria}">${cdata(CATEGORIAS[a.categoria])}</category>${metaPost("_thumbnail_id", foto)}</item>`,
  ];
});
fs.writeFileSync(
  path.join(SAIDA, "artigos", "caderno-dnr.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:wp="http://wordpress.org/export/1.2/"><channel><title>Caderno DNR</title><link>${WP}</link><language>pt-BR</language><wp:wxr_version>1.2</wp:wxr_version><wp:base_site_url>${WP}</wp:base_site_url><wp:base_blog_url>${WP}</wp:base_blog_url>
<wp:author><wp:author_id>1</wp:author_id><wp:author_login>${cdata("dnr")}</wp:author_login><wp:author_email>${cdata("")}</wp:author_email><wp:author_display_name>${cdata("DNR")}</wp:author_display_name></wp:author>
${Object.entries(CATEGORIAS).map(([k, v], i) => `<wp:category><wp:term_id>${800 + i}</wp:term_id><wp:category_nicename>${k}</wp:category_nicename><wp:category_parent></wp:category_parent><wp:cat_name>${cdata(v)}</wp:cat_name></wp:category>`).join("\n")}
${itens.join("\n")}
</channel></rss>
`,
);

console.log(`Gerado para ${WP}: ${Object.keys(SECOES).length + 1} templates e ${artigos.length} artigos.`);
