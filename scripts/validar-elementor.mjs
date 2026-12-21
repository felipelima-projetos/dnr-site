/** Confere a estrutura dos templates exportados. Uso: node scripts/validar-elementor.mjs */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "EXPORT_ELEMENTOR_DNR");
const PLUGIN = path.join(BASE, "plugin", "dnr-elementor");
const NATIVOS = new Set(["heading", "text-editor", "image", "button", "toggle", "html"]);
const PRO = new Set(["form", "nav-menu"]);
let erros = 0;
const falha = (arq, msg) => (erros++, console.log(`FALHA ${arq}: ${msg}`));

for (const arq of fs.readdirSync(path.join(BASE, "templates")).sort()) {
  const t = JSON.parse(fs.readFileSync(path.join(BASE, "templates", arq), "utf8"));
  for (const c of ["content", "page_settings", "version", "title", "type"]) if (!(c in t)) falha(arq, `falta "${c}"`);
  if (!Array.isArray(t.content) || !t.content.length) falha(arq, "sem conteúdo");
  if (!["page", "container"].includes(t.type)) falha(arq, `tipo ${t.type}`);
  const ids = new Set();
  const n = { container: 0, widget: 0, pro: new Set(), imagens: 0 };
  const visitar = (el, nivel) => {
    if (!/^[0-9a-f]{7}$/.test(el.id) || ids.has(el.id)) falha(arq, `id inválido ou repetido: ${el.id}`);
    ids.add(el.id);
    if (!el.settings || !Array.isArray(el.elements)) return falha(arq, `elemento ${el.id} incompleto`);
    if (el.elType === "container") {
      n.container++;
      if (el.isInner !== nivel > 0) falha(arq, `isInner incorreto em ${el.id}`);
    } else if (el.elType === "widget") {
      n.widget++;
      if (PRO.has(el.widgetType)) n.pro.add(el.widgetType);
      else if (!NATIVOS.has(el.widgetType)) falha(arq, `widget desconhecido ${el.widgetType}`);
      if (el.elements.length) falha(arq, `widget com filhos ${el.id}`);
    } else falha(arq, `elType ${el.elType}`);
    if (el.widgetType === "image") {
      n.imagens++;
      if (!fs.existsSync(path.join(PLUGIN, "img", path.basename(el.settings.image.url)))) falha(arq, `imagem ausente ${el.settings.image.url}`);
    }
    el.elements.forEach((f) => visitar(f, nivel + 1));
  };
  t.content.forEach((el) => visitar(el, 0));
  console.log(`${arq}: ${t.type}, ${n.container} containers, ${n.widget} widgets, ${n.imagens} imagens${n.pro.size ? `, Pro: ${[...n.pro].join(", ")}` : ""}`);
}
console.log(erros ? `${erros} erro(s)` : "Estrutura válida.");
process.exit(erros ? 1 : 0);
