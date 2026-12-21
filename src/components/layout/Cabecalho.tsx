"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { travarRolagem } from "@/components/effects/RolagemSuave";
import { NAV, SITE } from "@/data/site";
import { gsap, MOVIMENTO, useGSAP } from "@/lib/gsap";

export function Cabecalho() {
  const naHome = usePathname() === "/";
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [oculto, setOculto] = useState(false);
  const raiz = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    let anterior = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > window.innerHeight * 0.25);
      if (Math.abs(y - anterior) > 6) {
        setOculto(y > anterior && y > window.innerHeight);
        anterior = y;
      }
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useGSAP(
    () => {
      const d = window.matchMedia(MOVIMENTO).matches ? 1 : 0.01;
      tl.current = gsap
        .timeline({ paused: true })
        .set(menu.current, { visibility: "visible" })
        .fromTo(menu.current, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8 * d, ease: "expo.inOut" })
        .fromTo(".menu__item > a", { yPercent: 110 }, { yPercent: 0, duration: 0.8 * d, stagger: 0.06 * d, ease: "expo.out" }, 0.4 * d)
        .fromTo(".menu__rodape", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 * d }, 0.8 * d);
    },
    { scope: raiz },
  );

  useEffect(() => {
    if (!aberto) return;
    travarRolagem(true);
    const linha = tl.current;
    linha?.timeScale(1).play();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
      if (e.key === "Tab") {
        const focos = [botao.current, ...(menu.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(Boolean) as HTMLElement[];
        const i = focos.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        focos[(i + (e.shiftKey ? -1 : 1) + focos.length) % focos.length].focus();
      }
    };
    const largo = window.matchMedia("(min-width: 901px)");
    const aoAlargar = () => largo.matches && setAberto(false);
    largo.addEventListener("change", aoAlargar);
    window.addEventListener("keydown", aoTeclar);
    return () => {
      travarRolagem(false);
      linha?.timeScale(1.8).reverse();
      largo.removeEventListener("change", aoAlargar);
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  // Âncoras nativas dentro da home: o Lenis cuida da rolagem.
  const destino = (href: string) => (naHome ? href.slice(1) : href);
  const solido = !naHome || rolou;

  return (
    <header ref={raiz} className={`cab${solido ? " cab--solido" : ""}${oculto && !aberto ? " cab--oculto" : ""}${aberto ? " cab--aberto" : ""}`}>
      <div className="cab__barra">
        <Link href="/" className="cab__logo" aria-label="DNR Sociedade de Advogados, página inicial" onClick={() => setAberto(false)}>
          <Logo assinatura={false} />
        </Link>
        <nav className="cab__nav" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={destino(n.href)}>
              {n.rotulo}
            </a>
          ))}
        </nav>
        <button ref={botao} className="cab__botao" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto((v) => !v)}>
          <span>{aberto ? "Fechar" : "Menu"}</span>
          <i aria-hidden />
        </button>
      </div>
      <div className="menu" id="menu" ref={menu}>
        <ul>
          {NAV.map((n) => (
            <li className="menu__item" key={n.href}>
              <a href={destino(n.href)} onClick={() => setAberto(false)}>
                {n.rotulo}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu__rodape">
          <a href={SITE.telefone.href}>{SITE.telefone.texto}</a>
          <a href={SITE.instagram.href} target="_blank" rel="noopener noreferrer">
            {SITE.instagram.texto}
          </a>
        </div>
      </div>
    </header>
  );
}
