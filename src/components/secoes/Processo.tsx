"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PASSOS = [
  ["Conversa", "Uma chamada ou mensagem de 15 minutos para perceber o seu negócio, os seus clientes e o que precisa."],
  ["Proposta", "Recebe uma proposta clara: o que inclui, preço fechado e prazo de entrega."],
  ["Design e desenvolvimento", "Desenhamos e construímos o website. Vê o progresso e dá a sua opinião em cada etapa."],
  ["Lançamento", "Publicamos, ligamos o domínio, o Google e o WhatsApp, e explicamos-lhe tudo. Continuamos por perto."],
];

export default function Processo() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".p-progresso",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".p-lista", start: "top 60%", end: "bottom 60%", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>(".p-passo").forEach((p) => {
          ScrollTrigger.create({ trigger: p, start: "top 62%", end: "bottom 62%", toggleClass: { targets: p, className: "ativo" } });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="processo" className="bg-nevoa py-28 md:py-40" aria-labelledby="t-processo">
      <div className="contentor grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <h2 id="t-processo" className="titulo-lg" data-revela>Um processo simples, do início ao fim.</h2>
            <p className="mt-6 max-w-[38ch] leading-relaxed text-pedra" data-sobe>
              Sem jargão técnico nem surpresas. Sabe sempre em que fase está o seu projeto.
            </p>
          </div>
        </div>
        <ol className="p-lista relative md:col-span-6 md:col-start-7">
          <span className="absolute bottom-2 left-[19px] top-2 w-px bg-linha" aria-hidden="true" />
          <span className="p-progresso absolute bottom-2 left-[19px] top-2 w-px origin-top bg-grafite" aria-hidden="true" />
          {PASSOS.map(([t, d], i) => (
            <li key={t} className="p-passo group relative pb-14 pl-16 last:pb-0">
              <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-linha bg-nevoa text-sm transition-colors duration-500 group-[.ativo]:border-grafite group-[.ativo]:bg-grafite group-[.ativo]:text-papel">
                {i + 1}
              </span>
              <h3 className="pt-1.5 text-2xl font-medium tracking-[-0.025em]">{t}</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-pedra">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
