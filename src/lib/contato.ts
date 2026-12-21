export type CampoContato = "nome" | "contato" | "mensagem";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validação única, usada no navegador e no servidor. */
export function validarContato(bruto: Record<string, unknown>) {
  const ler = (c: CampoContato, max: number) => (typeof bruto[c] === "string" ? (bruto[c] as string).trim().slice(0, max) : "");
  const dados = {
    nome: ler("nome", 120).replace(/[\r\n]+/g, " "),
    contato: ler("contato", 160).replace(/[\r\n]+/g, " "),
    mensagem: ler("mensagem", 2000),
  };
  const erros: Partial<Record<CampoContato, string>> = {};
  if (dados.nome.length < 2) erros.nome = "Informe seu nome.";
  const digitos = dados.contato.replace(/\D/g, "").length;
  if (!EMAIL.test(dados.contato) && !(digitos >= 10 && digitos <= 13)) erros.contato = "Informe um e-mail ou telefone com DDD.";
  if (dados.mensagem.length < 10) erros.mensagem = "Escreva um pouco mais sobre o assunto.";
  return { dados, erros };
}
