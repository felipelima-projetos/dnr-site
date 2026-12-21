import { Logo } from "@/components/brand/Logo";
import { LINKS_UTEIS, MAPA_LINK, SITE } from "@/data/site";

export function Rodape() {
  const e = SITE.endereco;
  return (
    <footer className="rod">
      <div className="rod__grade caixa">
        <div>
          <p className="rod__frase">Advocacia empresarial. Estratégia jurídica. Segurança para decisões.</p>
          <address>
            {e.edificio}
            <br />
            {e.rua}, {e.bairro}
            <br />
            {e.cidade}/{e.uf}, CEP {e.cep}
          </address>
          <p className="rod__canais">
            <a href={SITE.telefone.href}>{SITE.telefone.texto}</a>
            <a href={SITE.instagram.href} target="_blank" rel="noopener noreferrer">
              {SITE.instagram.texto}
            </a>
            <a href={MAPA_LINK} target="_blank" rel="noopener noreferrer">
              Como chegar
            </a>
          </p>
        </div>
        <nav id="links-uteis" aria-labelledby="titulo-links">
          <h2 id="titulo-links">Links úteis</h2>
          <ul>
            {LINKS_UTEIS.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="rod__marca caixa" aria-hidden>
        <Logo assinatura={false} />
      </div>
      <p className="rod__legal caixa">© 2026 DNR Sociedade de Advogados. Todos os direitos reservados.</p>
    </footer>
  );
}
