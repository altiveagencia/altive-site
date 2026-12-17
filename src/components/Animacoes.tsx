"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animações de scroll partilhadas, ativadas por atributos:
 *  [data-revela]  → título revelado linha a linha (máscara)
 *  [data-sobe]    → elemento sobe e aparece (em grupos, com stagger)
 *  [data-imagem]  → imagem/bloco revelado com clip-path
 *  [data-palavras]→ texto que "acende" palavra a palavra com o scroll
 * Com prefers-reduced-motion nada é escondido.
 */
export default function Animacoes() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // SplitText só é descarregado depois das fontes (não pesa no primeiro carregamento)
      Promise.all([import("gsap/SplitText"), document.fonts.ready]).then(([{ SplitText }]) => {
        gsap.registerPlugin(SplitText);
        gsap.utils.toArray<HTMLElement>("[data-revela]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            aria: "none",
            autoSplit: true,
            onSplit: (s) =>
              gsap.from(s.lines, {
                yPercent: 105,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-palavras]").forEach((el) => {
          const s = SplitText.create(el, { type: "words", aria: "none" });
          gsap.fromTo(
            s.words,
            { opacity: 0.2 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });
        ScrollTrigger.refresh();
      });

      gsap.set("[data-sobe]", { y: 28, opacity: 0 });
      ScrollTrigger.batch("[data-sobe]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 }),
      });

      gsap.utils.toArray<HTMLElement>("[data-imagem]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 8% 12% 8% round 20px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true },
          },
        );
      });
    });
  });
  return null;
}
