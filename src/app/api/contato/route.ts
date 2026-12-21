import { validarContato } from "@/lib/contato";
import { emailConfigurado } from "@/lib/email";

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return Response.json({ erro: "tamanho" }, { status: 413 });
  const bruto = await req.json().catch(() => null);
  if (!bruto || typeof bruto !== "object") return Response.json({ erro: "formato" }, { status: 400 });

  const { dados, erros } = validarContato(bruto);
  if (Object.keys(erros).length) return Response.json({ erros }, { status: 422 });
  if (bruto.site) return Response.json({ ok: true }); // isca preenchida: robô
  if (!emailConfigurado()) return Response.json({ erro: "nao-configurado" }, { status: 503 });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTATO_DE,
        to: [process.env.CONTATO_PARA],
        subject: `Contato pelo site: ${dados.nome}`,
        text: `Nome: ${dados.nome}\nContato: ${dados.contato}\n\n${dados.mensagem}`,
        ...(dados.contato.includes("@") ? { reply_to: dados.contato } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) throw new Error(`Resend respondeu ${r.status}`);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Falha no envio do contato:", e instanceof Error ? e.message : e);
    return Response.json({ erro: "envio" }, { status: 502 });
  }
}
