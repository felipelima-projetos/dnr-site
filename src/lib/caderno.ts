import "server-only";
import fs from "node:fs";
import path from "node:path";
import { CATEGORIAS, type CategoriaId } from "@/data/categorias";

export type Bloco = { tipo: "p" | "h2"; texto: string } | { tipo: "ul"; itens: string[] };

export interface Artigo {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: CategoriaId;
  data: string;
  imagem: string;
  alt: string;
  instagram?: string;
  nota?: string;
  destaque: boolean;
  blocos: Bloco[];
}

const PASTA = path.join(process.cwd(), "content", "caderno");

/** Lê o corpo: parágrafos, "## subtítulos" e listas com "- ". */
function lerBlocos(corpo: string): Bloco[] {
  return corpo
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b): Bloco => {
      if (b.startsWith("## ")) return { tipo: "h2", texto: b.slice(3).trim() };
      if (b.startsWith("- ")) return { tipo: "ul", itens: b.split("\n").map((l) => l.replace(/^-\s+/, "").trim()) };
      return { tipo: "p", texto: b.replace(/\n/g, " ") };
    });
}

function lerArtigo(arquivo: string): Artigo {
  const bruto = fs.readFileSync(path.join(PASTA, arquivo), "utf8").replace(/\r\n/g, "\n");
  const partes = bruto.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!partes) throw new Error(`Caderno: cabeçalho ausente em ${arquivo}`);
  const campos: Record<string, string> = {};
  for (const linha of partes[1].split("\n")) {
    const i = linha.indexOf(":");
    if (i > 0) campos[linha.slice(0, i).trim()] = linha.slice(i + 1).trim();
  }
  for (const c of ["titulo", "resumo", "categoria", "data", "imagem", "alt"]) {
    if (!campos[c]) throw new Error(`Caderno: campo "${c}" ausente em ${arquivo}`);
  }
  if (!(campos.categoria in CATEGORIAS)) throw new Error(`Caderno: categoria inválida em ${arquivo}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(campos.data)) throw new Error(`Caderno: data inválida em ${arquivo}`);
  return {
    slug: arquivo.replace(/\.md$/, ""),
    titulo: campos.titulo,
    resumo: campos.resumo,
    categoria: campos.categoria as CategoriaId,
    data: campos.data,
    imagem: campos.imagem,
    alt: campos.alt,
    instagram: campos.instagram || undefined,
    nota: campos.nota || undefined,
    destaque: campos.destaque === "sim",
    blocos: lerBlocos(partes[2]),
  };
}

/** Todos os artigos, do mais recente para o mais antigo. */
export function listarArtigos(): Artigo[] {
  return fs
    .readdirSync(PASTA)
    .filter((f) => f.endsWith(".md"))
    .map(lerArtigo)
    .sort((a, b) => b.data.localeCompare(a.data));
}
