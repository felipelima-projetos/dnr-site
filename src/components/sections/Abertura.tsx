"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOVIMENTO, useGSAP } from "@/lib/gsap";

/**
 * Da fachada para dentro: a arquitetura em tela cheia se reduz até virar a
 * janela por onde se entra na recepção real da DNR.
 *
 * `--p` (0 a 1) é a única variável animada da moldura. As margens finais
 * ficam no CSS, por breakpoint, então a cena não depende de medidas em JS.
 */
export function Abertura() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(raiz);
      mm.add(MOVIMENTO, () => {
        // O texto só entra quando a imagem já liberou a área dele.
        const celular = window.matchMedia("(max-width: 900px)").matches;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
          })
          .to(".ab__titulo", { yPercent: -45, duration: 0.34 }, 0)
          .to(".ab__copia", { autoAlpha: 0, duration: 0.2 }, 0.08)
          .to(".ab__veu", { opacity: 0, duration: 0.3 }, 0.05)
          .fromTo(".ab__moldura", { "--p": 0 }, { "--p": 1, duration: 0.5, ease: "power2.inOut" }, 0.04)
          .fromTo(".ab__fachada img", { scale: 1.12 }, { scale: 1, duration: 0.55 }, 0)
          // uma folha dourada cobre a fachada e, sobre ela, sobe a recepção
          .fromTo(".ab__dentro", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "power2.inOut" }, 0.4)
          .fromTo(".ab__dentro img", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "power2.inOut" }, 0.54)
          .fromTo(".ab__dentro img", { scale: 1.3 }, { scale: 1, duration: 0.45, ease: "power2.out" }, 0.46)
          .fromTo(".ab__escritorio > *", { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.16, stagger: 0.07, ease: "power2.out" }, celular ? 0.4 : 0.36)
          .to({}, { duration: 0.08 }, 0.92);
      });
    },
    { scope: raiz },
  );

  return (
    <section className="ab" ref={raiz} aria-label="Abertura">
      {/* a âncora fica no ponto da cena em que o texto já está visível */}
      <span className="ab__ancora" id="escritorio" />
      <div className="ab__palco">
        <div className="ab__moldura">
          <div className="ab__fachada">
            <Image src="/images/fachada-curva.webp" alt="" fill preload sizes="100vw" />
          </div>
          <div className="ab__veu" />
          <div className="ab__dentro">
            <Image src="/images/dnr-recepcao.webp" alt="Recepção da DNR em Fortaleza: logotipo em metal sobre painel de madeira" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
        </div>

        <div className="ab__copia caixa">
          <h1 className="ab__titulo">
            <span className="ab__linha">
              <span>Direito para</span>
            </span>{" "}
            <span className="ab__linha">
              <span>quem decide.</span>
            </span>
          </h1>
          <p className="ab__sub">
            Advocacia empresarial e tributária em Fortaleza, com atuação em todo o país. Estratégia jurídica e segurança para decisões.
          </p>
        </div>

        <div className="ab__escritorio">
          <h2>Três décadas ao lado de empresas e empresários.</h2>
          <p>
            A DNR nasceu da consultoria empresarial. Por isso, antes de responder à pergunta jurídica, procura entender o negócio que está por trás dela.
          </p>
          <p>
            Com sede em Fortaleza, o escritório reúne uma carteira diversificada de clientes, de diferentes segmentos e estados. Muitos permanecem conosco há décadas.
          </p>
        </div>
      </div>
    </section>
  );
}
