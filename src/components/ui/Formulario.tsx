"use client";

import { useState } from "react";
import { linkWhatsApp } from "@/data/site";
import { type CampoContato, validarContato } from "@/lib/contato";

type Estado = "parado" | "enviando" | "enviado" | "falhou" | "whatsapp";

export function Formulario({ porEmail }: { porEmail: boolean }) {
  const [erros, setErros] = useState<Partial<Record<CampoContato, string>>>({});
  const [estado, setEstado] = useState<Estado>("parado");
  const [zap, setZap] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const bruto = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const { dados, erros: achados } = validarContato(bruto);
    setErros(achados);
    setEstado("parado");
    const primeiro = Object.keys(achados)[0];
    if (primeiro) {
      form.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }
    const link = linkWhatsApp(`Olá! Meu nome é ${dados.nome}.\n\n${dados.mensagem}\n\nContato: ${dados.contato}`);
    setZap(link);

    if (!porEmail) {
      window.open(link, "_blank", "noopener,noreferrer");
      setEstado("whatsapp");
      return;
    }
    setEstado("enviando");
    try {
      const r = await fetch("/api/contato", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(bruto) });
      if (!r.ok) throw new Error(String(r.status));
      setEstado("enviado");
      form.reset();
    } catch {
      setEstado("falhou");
    }
  }

  const campo = (nome: CampoContato) => ({
    id: `f-${nome}`,
    name: nome,
    "aria-invalid": Boolean(erros[nome]),
    "aria-describedby": erros[nome] ? `e-${nome}` : undefined,
  });
  const erro = (nome: CampoContato) => erros[nome] && <small id={`e-${nome}`}>{erros[nome]}</small>;

  return (
    <form className="form" onSubmit={enviar} noValidate>
      <div className="form__campo">
        <label htmlFor="f-nome">Nome</label>
        <input {...campo("nome")} autoComplete="name" maxLength={120} />
        {erro("nome")}
      </div>
      <div className="form__campo">
        <label htmlFor="f-contato">E-mail ou telefone</label>
        <input {...campo("contato")} autoComplete="email" maxLength={160} />
        {erro("contato")}
      </div>
      <div className="form__campo">
        <label htmlFor="f-mensagem">Como podemos ajudar?</label>
        <textarea {...campo("mensagem")} rows={4} maxLength={2000} />
        {erro("mensagem")}
      </div>
      <input className="form__isca" name="site" tabIndex={-1} autoComplete="off" aria-hidden />
      <p className="form__aviso">Usamos estes dados apenas para responder ao seu contato. Evite enviar documentos ou informações sigilosas nesta primeira mensagem.</p>
      <button className="botao" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando" : porEmail ? "Enviar mensagem" : "Enviar pelo WhatsApp"}
      </button>
      <div className="form__retorno" role="status">
        {estado === "enviado" && <p>Mensagem enviada. O escritório responderá pelo contato informado.</p>}
        {estado === "whatsapp" && (
          <p>
            Sua mensagem está pronta no WhatsApp. Se a janela não abriu,{" "}
            <a href={zap} target="_blank" rel="noopener noreferrer">
              toque aqui para continuar
            </a>
            .
          </p>
        )}
        {estado === "falhou" && (
          <p>
            Não foi possível enviar agora.{" "}
            <a href={zap} target="_blank" rel="noopener noreferrer">
              Envie a mesma mensagem pelo WhatsApp
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
