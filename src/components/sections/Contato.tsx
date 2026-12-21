import { Formulario } from "@/components/ui/Formulario";
import { Mapa } from "@/components/ui/Mapa";
import { Seta } from "@/components/ui/Seta";
import { linkWhatsApp, SITE } from "@/data/site";
import { emailConfigurado } from "@/lib/email";

export function Contato() {
  const e = SITE.endereco;
  return (
    <section className="ct" id="contato">
      <div className="caixa ct__grade">
        <div className="ct__lado">
          <h2 className="ct__titulo mv-linhas">Vamos conversar antes da decisão.</h2>
          <ul className="ct__canais">
            <li>
              <span>Telefone</span>
              <a href={SITE.telefone.href}>{SITE.telefone.texto}</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={linkWhatsApp("Olá! Gostaria de falar com a DNR Sociedade de Advogados.")} target="_blank" rel="noopener noreferrer">
                {SITE.whatsapp.texto} <Seta externa />
              </a>
            </li>
            <li>
              <span>Endereço</span>
              <address>
                {e.edificio}
                <br />
                {e.rua}, {e.bairro}
                <br />
                {e.cidade}/{e.uf}, CEP {e.cep}
              </address>
            </li>
          </ul>
        </div>
        <Formulario porEmail={emailConfigurado()} />
      </div>
      <div className="caixa">
        <Mapa />
      </div>
    </section>
  );
}
