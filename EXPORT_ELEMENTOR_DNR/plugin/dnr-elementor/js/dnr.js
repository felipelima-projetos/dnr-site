/* DNR para Elementor: cenas de scroll com GSAP 3, ScrollTrigger e SplitText.
   Tudo é acionado por classes CSS aplicadas nos containers e widgets. */
(function () {
  "use strict";

  function equipe() {
    var pessoas = document.querySelectorAll(".dnr-eq__pessoa");
    pessoas.forEach(function (p) {
      if (p.dataset.dnr) return;
      p.dataset.dnr = "1";
      var nome = p.querySelector(".elementor-heading-title");
      var retrato = p.querySelector(".dnr-eq__retrato");
      function abrir() {
        pessoas.forEach(function (o) {
          var ativa = o === p;
          o.classList.toggle("ativa", ativa);
          var r = o.querySelector(".dnr-eq__retrato");
          if (r) r.setAttribute("aria-expanded", String(ativa));
        });
      }
      p.addEventListener("click", abrir);
      if (retrato && window.matchMedia("(min-width: 901px)").matches) {
        retrato.tabIndex = 0;
        retrato.setAttribute("role", "button");
        retrato.setAttribute("aria-expanded", String(p.classList.contains("ativa")));
        retrato.setAttribute("aria-label", "Ver trajetória de " + (nome ? nome.textContent.trim() : ""));
        retrato.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            abrir();
          }
        });
      }
    });
  }

  function movimento() {
    var gsap = window.gsap;
    if (!gsap || !window.ScrollTrigger || !window.SplitText) return;
    gsap.registerPlugin(window.ScrollTrigger, window.SplitText);
    window.ScrollTrigger.config({ ignoreMobileResize: true });

    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", function () {
      var raiz = document.documentElement;
      raiz.classList.add("dnr-mov");
      var todos = gsap.utils.toArray;
      var divisoes = [];
      var largo = window.matchMedia("(min-width: 901px)").matches;

      todos(".dnr-ab").forEach(function (ab) {
        var $ = gsap.utils.selector(ab);
        gsap.from($(".dnr-ab__titulo, .dnr-ab__sub"), { y: 60, autoAlpha: 0, duration: 1.4, stagger: 0.15, ease: "expo.out" });
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ab, start: "top top", end: "bottom bottom", scrub: 0.5 } })
          .to($(".dnr-ab__copia"), { yPercent: -30, autoAlpha: 0, duration: 0.24 }, 0.04)
          .fromTo($(".dnr-ab__fachada"), { "--veu": 1 }, { "--veu": 0, duration: 0.3 }, 0.05)
          .fromTo($(".dnr-ab__moldura"), { "--p": 0 }, { "--p": 1, duration: 0.5, ease: "power2.inOut" }, 0.04)
          .fromTo($(".dnr-ab__fachada img"), { scale: 1.12 }, { scale: 1, duration: 0.55 }, 0)
          .fromTo($(".dnr-ab__dentro"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "power2.inOut" }, 0.4)
          .fromTo($(".dnr-ab__dentro img"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "power2.inOut" }, 0.54)
          .fromTo($(".dnr-ab__dentro img"), { scale: 1.3 }, { scale: 1, duration: 0.45, ease: "power2.out" }, 0.46)
          .fromTo($(".dnr-ab__escritorio > *"), { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.16, stagger: 0.07, ease: "power2.out" }, largo ? 0.36 : 0.4)
          .to({}, { duration: 0.08 }, 0.92);
      });

      todos(".mv-linhas .elementor-heading-title, .elementor-heading-title.mv-linhas").forEach(function (el) {
        divisoes.push(
          window.SplitText.create(el, {
            type: "lines", mask: "lines", linesClass: "linha", aria: "none", autoSplit: true,
            onSplit: function (s) {
              return gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%" } });
            },
          })
        );
      });

      todos(".mv-palavras .elementor-heading-title, .elementor-heading-title.mv-palavras").forEach(function (el) {
        var s = window.SplitText.create(el, { type: "words", aria: "none" });
        divisoes.push(s);
        gsap.fromTo(s.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.6 } });
      });

      todos(".mv-mascara").forEach(function (el) {
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 82%" } })
          .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" })
          .fromTo(el.querySelectorAll("img"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }, 0.4)
          .fromTo(el.querySelectorAll("img"), { scale: 1.22 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0.6);
      });

      if (largo) {
        var camadas = todos(".dnr-at__camada");
        todos(".dnr-at__cap").forEach(function (cap, i) {
          if (!i || !camadas[i]) return;
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: cap, start: "top 85%", end: "top 25%", scrub: 0.4 } })
            .fromTo(camadas[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
            .fromTo(camadas[i].querySelectorAll("img"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0.18);
        });
      }

      todos(".dnr-df__item").forEach(function (item) {
        gsap.fromTo(item, { opacity: 0.2 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: item, start: "top 88%", end: "top 58%", scrub: true } });
      });
      todos(".dnr-ufs").forEach(function (g) {
        gsap.from(g.children, { scaleY: 0, transformOrigin: "50% 100%", duration: 1, stagger: 0.03, ease: "expo.out", scrollTrigger: { trigger: g, start: "top 85%" } });
      });

      return function () {
        divisoes.forEach(function (s) { s.revert(); });
        raiz.classList.remove("dnr-mov");
      };
    });
  }

  function iniciar() {
    equipe();
    // No editor do Elementor tudo fica parado e editável.
    if (document.body.classList.contains("elementor-editor-active")) return;
    movimento();
    window.addEventListener("load", function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
