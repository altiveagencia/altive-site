"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MolduraBrowser, MolduraTelemovel } from "@/components/Dispositivos";
import type { Escultura } from "./escultura";
import { comBase } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DEMO = comBase("/projetos/clinica-dentaria/");

/**
 * Hero interativa:
 * 1. a escultura (ALTIVE FORM 01) aparece e gira com o scroll;
 * 2. desloca-se para o centro e desdobra-se num painel plano;
 * 3. o painel dá lugar a um website real (iframe) com as mesmas medidas;
 * 4. a composição abre-se em desktop + telemóvel.
 * Tudo é reversível e controlado pela posição do scroll (scrub).
 */
export default function Hero() {
  const secao = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const browserRef = useRef<HTMLDivElement>(null);
  const [demoSrc, setDemoSrc] = useState<string | null>(null);
  const [modo, setModo] = useState<"3d" | "estatico">("3d");

  useGSAP(
    () => {
      const el = secao.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // A entrada do texto é feita em CSS (.entra-linha / .entra-suave): começa antes do JavaScript.

      mm.add("(prefers-reduced-motion: reduce)", () => {
        setModo("estatico");
        setDemoSrc(DEMO);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let escultura: Escultura | null = null;
        let raf = 0;
        let visivel = true;
        let morto = false;
        let tl: gsap.core.Timeline | null = null;
        let medirRef: (() => void) | null = null;
        const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting));
        io.observe(el);

        // O 3D (Three.js) só é carregado na primeira interação: até lá mostra-se a imagem
        // da escultura, idêntica à pose inicial. Assim o primeiro carregamento é leve.
        const EVENTOS = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
        const interacao = () =>
          new Promise<void>((ok) => {
            const f = () => {
              EVENTOS.forEach((n) => window.removeEventListener(n, f));
              ok();
            };
            EVENTOS.forEach((n) => window.addEventListener(n, f, { passive: true, once: true }));
            if (window.scrollY > 0) f();
          });

        (async () => {
          await interacao();
          if (morto) return;
          const mod = await import("./escultura");
          if (morto) return;
          if (!mod.webglDisponivel()) {
            setModo("estatico");
            setDemoSrc(DEMO);
            return;
          }
          const canvas = canvasRef.current!;
          const estreito = window.matchMedia("(max-width: 767px)").matches;
          const leve = estreito || (navigator.hardwareConcurrency ?? 8) <= 4;
          escultura = await mod.criarEscultura(canvas, { leve });
          if (morto) {
            escultura.destruir();
            return;
          }
          const e = escultura.estado;
          if (process.env.NODE_ENV !== "production") (window as unknown as { __escultura: Escultura }).__escultura = escultura;

          // Medidas dependentes do ecrã (recalculadas em cada refresh)
          const L = { x0: 0, y0: 0, s0: 1, s1: 1, xp: 0, yp: 0, sp: 1 };
          const medir = () => {
            if (!escultura) return;
            const w = el.clientWidth;
            const h = el.clientHeight;
            escultura.redimensionar(w, h);
            const mob = w < 768;
            // Escultura inicial
            L.s0 = mob ? Math.min((h * 0.36) / mod.ALTURA_NO, (w * 0.9) / mod.ALTURA_NO) : (h * 0.6) / mod.ALTURA_NO;
            L.x0 = mob ? 0 : w * 0.22;
            L.y0 = mob ? h * 0.27 : h * 0.02;
            L.s1 = L.s0 * 0.85;
            // Painel final = moldura do browser (medida sem transformações)
            const b = browserRef.current!;
            const tela = b.querySelector<HTMLElement>("[data-tela]")!;
            // o browser está centrado com translate(-50%,-50%): offsetLeft/Top = centro
            L.sp = tela.offsetWidth / mod.PAINEL_L;
            L.xp = b.offsetLeft - w / 2;
            L.yp = b.offsetTop - b.offsetHeight / 2 + tela.offsetTop + tela.offsetHeight / 2 - h / 2;
          };
          medir();
          Object.assign(e, { x: L.x0, y: L.y0, escala: L.s0, morph: 0, alinhar: 0, giro: 0, opacidade: 1 });

          // centramento feito pelo GSAP (evita conflito com a propriedade CSS `translate`)
          gsap.set(q(".h-browser"), { translate: "none", xPercent: -50, yPercent: -50 });
          ScrollTrigger.addEventListener("refreshInit", medir);
          medirRef = medir;

          tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => (window.innerWidth < 768 ? "+=230%" : "+=300%"),
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: (st) => {
                if (st.progress > 0.25) setDemoSrc((s) => s ?? DEMO);
              },
            },
          });

          tl
            // 1. a escultura gira e o texto sai
            .to(e, { giro: Math.PI * 1.1, duration: 1.6, ease: "none" }, 0)
            .to(q(".h-texto"), { yPercent: -18, opacity: 0, duration: 0.7, ease: "power1.in" }, 0.25)
            .to(q(".h-dica"), { opacity: 0, duration: 0.3 }, 0)
            // 2. vai para o centro
            .to(e, { x: () => L.xp, y: () => L.yp, escala: () => L.s1, duration: 0.9, ease: "power2.inOut" }, 0.7)
            // 3. desdobra-se num ecrã
            .to(e, { morph: 1, duration: 1.1, ease: "power2.inOut" }, 1.25)
            .to(e, { alinhar: 1, duration: 1.0, ease: "power2.inOut" }, 1.3)
            .to(e, { escala: () => L.sp, duration: 1.0, ease: "power2.inOut" }, 1.35)
            // 4. o website aparece no lugar do painel
            .fromTo(q(".h-browser"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.3)
            .to(e, { opacidade: 0, duration: 0.25 }, 2.45)
            // 5. desktop + telemóvel
            .to(q(".h-browser"), { xPercent: () => (window.innerWidth < 768 ? -50 : -59), scale: () => (window.innerWidth < 768 ? 0.94 : 0.9), duration: 0.8, ease: "power2.inOut" }, 2.75)
            .fromTo(q(".h-telemovel"), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, 2.85)
            .fromTo(q(".h-legenda"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 3.2)
            .to({}, { duration: 0.5 });

          let ultima = 1;
          const loop = (t: number) => {
            raf = requestAnimationFrame(loop);
            // continua a desenhar até a opacidade chegar a 0 (limpa o último fotograma)
            if (visivel && escultura && (e.opacidade > 0.001 || ultima > 0.001)) escultura.render(t);
            ultima = e.opacidade;
          };
          raf = requestAnimationFrame(loop);
          // troca a imagem pela escultura viva assim que o primeiro fotograma estiver desenhado
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("vivo")));
          // o pin da hero é criado depois dos outros triggers: reordenar antes do refresh
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        })();

        return () => {
          morto = true;
          cancelAnimationFrame(raf);
          io.disconnect();
          tl?.kill();
          if (medirRef) ScrollTrigger.removeEventListener("refreshInit", medirRef);
          escultura?.destruir();
          escultura = null;
        };
      });
    },
    { scope: secao },
  );

  const estatico = modo === "estatico";

  return (
    <section
      ref={secao}
      id="inicio"
      aria-label="Apresentação"
      className={`grao relative overflow-hidden bg-[radial-gradient(120%_90%_at_70%_40%,#ffffff_0%,#f6f5f2_45%,#eceae5_100%)] ${
        estatico ? "" : "h-dvh min-h-[600px]"
      }`}
    >
      <div className="relative h-dvh min-h-[600px] [container-type:size]">
        {/* Imagem da escultura: primeira pintura, alternativa sem WebGL e com movimento reduzido */}
        {/* eslint-disable-next-line @next/next/no-img-element -- exportação estática, imagem já otimizada */}
        <img
          src={comBase("/escultura-poster.webp")}
          srcSet={`${comBase("/escultura-poster-700.webp")} 700w, ${comBase("/escultura-poster.webp")} 1200w`}
          sizes="(max-width: 767px) 90vw, 78vh"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-poster pointer-events-none absolute aspect-square w-[var(--lado)] select-none transition-opacity duration-500 [--lado:min(46.45cqh,116.13cqw)] [left:calc(50cqw-var(--lado)/2)] [top:calc(77cqh-var(--lado)/2)] md:[--lado:77.42cqh] md:[left:calc(72cqw-var(--lado)/2)] md:[top:calc(52cqh-var(--lado)/2)] [.vivo_&]:opacity-0"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 [.vivo_&]:opacity-100 ${estatico ? "hidden" : ""}`}
        />

        {/* Texto */}
        <div className="h-texto contentor relative z-10 flex h-full flex-col justify-start pt-[18vh] md:justify-center md:pt-0">
          <div className="max-w-[640px]">
            <h1 className="titulo-xl text-grafite">
              <span className="h-linha mascara"><span className="entra-linha block">O digital</span></span>
              <span className="h-linha mascara"><span className="entra-linha block [animation-delay:80ms]">pode levar o seu</span></span>
              <span className="h-linha mascara"><span className="entra-linha block [animation-delay:160ms]">negócio mais longe.</span></span>
            </h1>
            <p className="entra-suave mt-6 max-w-[420px] text-[1.05rem] leading-relaxed text-pedra">
              Criamos websites e experiências digitais que transformam a presença online das empresas.
            </p>
            <div className="entra-suave mt-9 [animation-delay:120ms]">
              <a href="#servicos" className="btn btn-escuro">
                Conhecer os nossos serviços
                <span className="seta" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {!estatico && (
          <div className="h-dica contentor pointer-events-none absolute inset-x-0 bottom-8 z-10 flex items-center gap-4 text-sm text-pedra">
            <span>Descubra a experiência</span>
            <span className="relative h-8 w-px overflow-hidden bg-linha">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[descer_1.8s_ease-in-out_infinite] bg-grafite" />
            </span>
          </div>
        )}
      </div>

      {/* Composição final: website + telemóvel */}
      {estatico ? (
        <div className="contentor pb-24">
          <div className="relative mx-auto max-w-[1000px] pr-[12%]">
            <MolduraBrowser src={demoSrc} titulo="Projeto conceptual: Clínica Lumen (versão desktop)" />
            <div className="absolute -bottom-8 right-0 w-[24%] max-w-[210px]">
              <MolduraTelemovel src={demoSrc} titulo="Projeto conceptual: Clínica Lumen (versão telemóvel)" />
            </div>
          </div>
          <p className="mt-14 text-sm text-pedra">Clínica Lumen · projeto conceptual ALTIVE</p>
        </div>
      ) : (
        <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
          <div
            ref={browserRef}
            style={{ width: "min(var(--bw), 1000px, calc((100dvh - 230px) * 1.6))" }}
            className="h-browser absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 [--bw:90vw] md:[--bw:64vw]"
          >
            <MolduraBrowser src={demoSrc} titulo="Projeto conceptual: Clínica Lumen (versão desktop)" />
          </div>
          <div
            style={{ width: "min(var(--tw), 210px, calc((100dvh - 200px) * 0.42))" }}
            className="h-telemovel absolute bottom-[8vh] right-[6vw] opacity-0 [--tw:34vw] md:bottom-[9vh] md:right-[12vw] md:[--tw:15vw]"
          >
            <MolduraTelemovel src={demoSrc} titulo="Projeto conceptual: Clínica Lumen (versão telemóvel)" />
          </div>
          <p className="h-legenda contentor absolute inset-x-0 bottom-6 text-sm text-pedra opacity-0">
            Clínica Lumen · projeto conceptual ALTIVE
          </p>
        </div>
      )}
    </section>
  );
}
