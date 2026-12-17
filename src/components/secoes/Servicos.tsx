"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SERVICOS, type ServicoId } from "@/lib/servicos";
import { pedirOrcamento } from "@/lib/orcamento";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Visuais de cada serviço (sem imagens, só CSS) ---------- */
function VisualWebsite() {
  return (
    <div className="v-anima absolute inset-6 flex flex-col overflow-hidden rounded-xl bg-branco shadow-[0_30px_60px_-30px_rgba(23,23,23,.35)] md:inset-10">
      <div className="flex h-6 items-center gap-1 border-b border-linha px-3">
        <i className="size-1.5 rounded-full bg-linha" /><i className="size-1.5 rounded-full bg-linha" /><i className="size-1.5 rounded-full bg-linha" />
      </div>
      <div className="grid flex-1 grid-cols-5 gap-3 p-4">
        <div className="col-span-3 flex flex-col justify-center gap-2">
          <span className="h-3 w-4/5 rounded bg-grafite" />
          <span className="h-3 w-3/5 rounded bg-grafite" />
          <span className="mt-2 h-1.5 w-full rounded bg-linha" />
          <span className="h-1.5 w-4/5 rounded bg-linha" />
          <span className="mt-3 h-5 w-20 rounded-full bg-grafite" />
        </div>
        <div className="col-span-2 rounded-lg bg-[linear-gradient(140deg,#f1f0ec,#dcd9d2)]" />
        <div className="col-span-5 grid grid-cols-3 gap-2">
          <span className="h-10 rounded-md bg-nevoa" /><span className="h-10 rounded-md bg-nevoa" /><span className="h-10 rounded-md bg-nevoa" />
        </div>
      </div>
    </div>
  );
}

function VisualLanding() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="v-anima relative h-[78%] aspect-[9/17] rounded-[26px] bg-grafite p-1.5 shadow-[0_30px_60px_-25px_rgba(23,23,23,.45)]">
        <div className="flex h-full flex-col gap-2 rounded-[21px] bg-branco p-4 pt-7">
          <span className="h-2.5 w-4/5 rounded bg-grafite" />
          <span className="h-2.5 w-3/5 rounded bg-grafite" />
          <span className="mt-1 h-1.5 w-full rounded bg-linha" />
          <span className="h-1.5 w-2/3 rounded bg-linha" />
          <span className="mt-auto h-16 rounded-lg bg-nevoa" />
          <span className="relative mt-2 grid h-8 place-items-center rounded-full bg-grafite text-[9px] font-medium text-papel">
            Quero saber mais
            <span className="absolute inset-0 animate-ping rounded-full bg-grafite/25" />
          </span>
        </div>
      </div>
    </div>
  );
}

function VisualRedesign() {
  const [pos, setPos] = useState(55);
  return (
    <div className="absolute inset-6 overflow-hidden rounded-xl md:inset-10">
      {/* Depois */}
      <div className="absolute inset-0 flex flex-col gap-2 bg-branco p-5">
        <span className="h-3 w-1/2 rounded bg-grafite" />
        <span className="h-3 w-2/5 rounded bg-grafite" />
        <span className="mt-1 h-1.5 w-3/5 rounded bg-linha" />
        <span className="mt-auto h-1/2 rounded-lg bg-[linear-gradient(140deg,#f1f0ec,#d8d5ce)]" />
      </div>
      {/* Antes */}
      <div
        className="absolute inset-0 flex flex-col gap-1.5 bg-[#e9e6f5] p-4 font-serif"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <span className="h-5 bg-[#7d6bd1]" />
        <span className="text-[10px] font-bold text-[#c2185b]">BEM-VINDO AO NOSSO SITE!!!</span>
        <span className="h-1.5 w-full bg-[#b3a9e0]" />
        <span className="h-1.5 w-full bg-[#b3a9e0]" />
        <div className="mt-1 grid flex-1 grid-cols-3 gap-1">
          <span className="bg-[#f4c2d7]" /><span className="bg-[#c7f0d8]" /><span className="bg-[#fff2a8]" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-grafite" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-grafite text-xs text-papel">↔</span>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-branco/90 px-2 py-0.5 text-[10px]">Antes</span>
      <span className="absolute right-3 top-3 rounded-full bg-grafite px-2 py-0.5 text-[10px] text-papel">Depois</span>
      <label className="sr-only" htmlFor="antes-depois">Comparar antes e depois</label>
      <input
        id="antes-depois"
        type="range"
        min={5}
        max={95}
        value={pos}
        onChange={(e) => setPos(+e.target.value)}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

function VisualExperiencia() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="v-orbita relative size-[58%] max-w-[260px]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#ecebe6_35%,#bdbab2_75%,#8f8c84_100%)] shadow-[0_40px_60px_-20px_rgba(23,23,23,.35)]" />
        <div className="absolute inset-[-14%] rounded-full border border-grafite/15" style={{ transform: "rotateX(70deg)" }} />
        <div className="absolute inset-[-28%] rounded-full border border-grafite/10" style={{ transform: "rotateX(70deg) rotateY(20deg)" }} />
      </div>
    </div>
  );
}

const VISUAIS: Record<ServicoId, () => React.ReactElement> = {
  website: VisualWebsite,
  landing: VisualLanding,
  redesign: VisualRedesign,
  experiencia: VisualExperiencia,
};

export default function Servicos() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Empilhamento só em ecrãs largos: no telemóvel os cartões são mais altos que o ecrã
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const cartoes = gsap.utils.toArray<HTMLElement>(".s-cartao");
        cartoes.forEach((c, i) => {
          const seguinte = cartoes[i + 1];
          if (!seguinte) return;
          gsap.to(c, {
            scale: 0.93,
            filter: "brightness(0.9)",
            ease: "none",
            scrollTrigger: { trigger: seguinte, start: "top 85%", end: "top 120px", scrub: true },
          });
        });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".v-orbita", { rotate: 360, duration: 24, repeat: -1, ease: "none" });
        gsap.utils.toArray<HTMLElement>(".v-anima").forEach((v) =>
          gsap.from(v, { y: 40, rotate: -2, ease: "none", scrollTrigger: { trigger: v, start: "top bottom", end: "center center", scrub: true } }),
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="servicos" className="relative bg-papel py-28 md:py-40" aria-labelledby="t-servicos">
      <div className="contentor">
        <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12">
          <h2 id="t-servicos" className="titulo-lg md:col-span-7" data-revela>
            Soluções digitais para negócios que querem crescer.
          </h2>
          <p className="self-end text-[1.05rem] leading-relaxed text-pedra md:col-span-4 md:col-start-9" data-sobe>
            Do conceito ao lançamento, criamos websites que geram resultados reais: mais contactos, mais pedidos, mais confiança.
          </p>
        </div>

        <ol className="flex flex-col gap-6">
          {SERVICOS.map((s, i) => {
            const Visual = VISUAIS[s.id];
            return (
              <li
                key={s.id}
                className="s-cartao origin-top md:sticky overflow-hidden rounded-[28px] border border-linha bg-branco"
                style={{ top: `${88 + i * 14}px` }}
              >
                <article className="grid min-h-[560px] md:grid-cols-2" aria-labelledby={`srv-${s.id}`}>
                  <div className="flex flex-col p-7 md:p-12">
                    <span className="text-sm text-pedra">{String(i + 1).padStart(2, "0")} / {String(SERVICOS.length).padStart(2, "0")}</span>
                    <h3 id={`srv-${s.id}`} className="titulo-md mt-6">{s.nome}</h3>
                    <p className="mt-2 text-lg text-grafite">{s.frase}</p>
                    <p className="mt-4 max-w-[46ch] leading-relaxed text-pedra">{s.descricao}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.beneficios.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-grafite" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Inclui">
                      {s.funcionalidades.map((f) => (
                        <li key={f} className="rounded-full border border-linha px-3 py-1 text-[0.8rem] text-pedra">{f}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <button type="button" onClick={() => pedirOrcamento(s.id)} className="btn btn-escuro">
                        Pedir orçamento
                        <span className="seta" aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                  <div className="relative m-3 min-h-[300px] overflow-hidden rounded-[20px] bg-[linear-gradient(160deg,#f4f3ef,#e6e4de)] md:m-4">
                    <Visual />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
