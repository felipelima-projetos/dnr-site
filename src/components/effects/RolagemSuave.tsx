"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOVIMENTO, ScrollTrigger } from "@/lib/gsap";

let instancia: Lenis | null = null;

export function travarRolagem(travar: boolean) {
  if (travar) instancia?.stop();
  else instancia?.start();
  document.documentElement.classList.toggle("travado", travar);
}

/** Lenis e ScrollTrigger no mesmo relógio. No toque, a rolagem é a nativa. */
export function RolagemSuave() {
  useEffect(() => {
    if (!window.matchMedia(MOVIMENTO).matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: true });
    instancia = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const passo = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(passo);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(passo);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      instancia = null;
    };
  }, []);
  return null;
}
