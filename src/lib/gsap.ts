"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/** Ponto único de registro do GSAP: importe sempre daqui. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // A barra de endereço do celular não deve recalcular as cenas.
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (process.env.NODE_ENV !== "production") Object.assign(window, { gsap, ScrollTrigger });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const MOVIMENTO = "(prefers-reduced-motion: no-preference)";
