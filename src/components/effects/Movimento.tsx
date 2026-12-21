"use client";

import { useRef } from "react";
import { gsap, MOVIMENTO, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Vocabulário de movimento do site, aplicado por classe:
 *   mv-linhas    título revelado linha a linha
 *   mv-palavras  texto que acende palavra a palavra com a rolagem
 *   mv-mascara   folha dourada que se abre e revela a fotografia
 *   mv-parallax  imagem que desliza dentro da moldura
 * Sem `once: true`: em páginas abertas com #âncora, gatilhos já ultrapassados se
 * destruiriam durante a criação dos demais e quebrariam o ScrollTrigger.
 * As seções continuam sendo componentes de servidor.
 */
export function Movimento({ children }: { children: React.ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(raiz);
      mm.add(MOVIMENTO, () => {
        const todos = (s: string) => gsap.utils.toArray<HTMLElement>(s, raiz.current);
        const divisoes: SplitText[] = [];

        todos(".mv-linhas").forEach((el) => {
          divisoes.push(
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              linesClass: "linha",
              aria: "none",
              autoSplit: true, // refaz as linhas quando a fonte carrega ou a largura muda
              onSplit: (s) =>
                gsap.from(s.lines, {
                  yPercent: 110,
                  duration: 1.1,
                  stagger: 0.09,
                  ease: "expo.out",
                  scrollTrigger: { trigger: el, start: "top 86%" },
                }),
            }),
          );
        });

        todos(".mv-palavras").forEach((el) => {
          const s = SplitText.create(el, { type: "words", aria: "none" });
          divisoes.push(s);
          gsap.fromTo(
            s.words,
            { opacity: 0.16 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.6 } },
          );
        });

        todos(".mv-mascara").forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%" } });
          tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" });
          const img = el.querySelector("img");
          if (img) {
            tl.fromTo(img, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }, 0.4);
            tl.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0.6);
          }
        });

        todos(".mv-parallax").forEach((el) => {
          const alvo = el.firstElementChild;
          if (!alvo) return;
          gsap.fromTo(
            alvo,
            { yPercent: -6 },
            { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        return () => divisoes.forEach((s) => s.revert());
      });
    },
    { scope: raiz },
  );

  return <div ref={raiz}>{children}</div>;
}
