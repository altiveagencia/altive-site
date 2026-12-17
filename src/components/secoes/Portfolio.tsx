"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { Flip as TipoFlip } from "gsap/Flip";
import { PROJETOS, SETORES, caminhoProjeto, type Projeto, type Setor } from "@/lib/projetos";
import { comBase } from "@/lib/config";
import { MolduraBrowser, MolduraTelemovel } from "@/components/Dispositivos";

// Flip é carregado a pedido, na primeira vez que se usa um filtro
let FlipMod: typeof TipoFlip | null = null;
async function obterFlip() {
  if (!FlipMod) {
    FlipMod = (await import("gsap/Flip")).Flip;
    gsap.registerPlugin(FlipMod);
  }
  return FlipMod;
}

type Dispositivo = "desktop" | "mobile";

/** Monta o iframe só quando o cartão se aproxima do ecrã. */
function usePerto<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [perto, setPerto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setPerto(true), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, perto };
}

function Cartao({ p, disp, abrir }: { p: Projeto; disp: Dispositivo; abrir: (p: Projeto) => void }) {
  const { ref, perto } = usePerto<HTMLLIElement>();
  const src = perto ? comBase(caminhoProjeto(p.slug)) : null;
  return (
    <li ref={ref} data-flip-id={p.slug} className="p-cartao group">
      <button
        type="button"
        onClick={() => abrir(p)}
        className="block w-full text-left"
      >
        <span className="sr-only">Pré-visualizar: </span>
        <div
          className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-[0.985]"
          style={{ background: p.cor }}
        >
          {disp === "desktop" ? (
            <div className="w-[84%] translate-y-[6%] transition-transform duration-700 ease-[var(--ease-suave)] group-hover:translate-y-[2%]">
              <MolduraBrowser src={src} titulo={`${p.marca} — desktop`} />
            </div>
          ) : (
            <div className="w-[30%] translate-y-[8%] transition-transform duration-700 ease-[var(--ease-suave)] group-hover:translate-y-[3%]">
              <MolduraTelemovel src={src} titulo={`${p.marca} — telemóvel`} />
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full bg-branco/90 px-3 py-1 text-xs text-grafite backdrop-blur">
            Projeto conceptual
          </span>
          <span className="absolute bottom-4 right-4 grid size-11 translate-y-2 place-items-center rounded-full bg-grafite text-papel opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-medium tracking-[-0.02em]">{p.setorNome}</h3>
            <p className="text-sm text-pedra">{p.marca}</p>
          </div>
          <span className="mt-1 text-pedra transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">→</span>
        </div>
      </button>
    </li>
  );
}

export default function Portfolio() {
  const [filtro, setFiltro] = useState<Setor | "todos">("todos");
  const [disp, setDisp] = useState<Dispositivo>("desktop");
  const [aberto, setAberto] = useState<Projeto | null>(null);
  const [dispModal, setDispModal] = useState<Dispositivo>("desktop");
  const grelha = useRef<HTMLUListElement>(null);
  const estadoFlip = useRef<ReturnType<typeof TipoFlip.getState> | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);

  const visiveis = PROJETOS.filter((p) => filtro === "todos" || p.setor === filtro);

  const mudarFiltro = async (f: Setor | "todos") => {
    const Flip = await obterFlip();
    if (grelha.current) estadoFlip.current = Flip.getState(grelha.current.querySelectorAll(".p-cartao"));
    setFiltro(f);
  };

  useEffect(() => {
    if (!estadoFlip.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      estadoFlip.current = null;
      return;
    }
    FlipMod?.from(estadoFlip.current, {
      duration: 0.7,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.4 }),
    });
    estadoFlip.current = null;
  }, [filtro]);

  const abrir = (p: Projeto) => {
    setAberto(p);
    setDispModal(disp);
    requestAnimationFrame(() => dialogo.current?.showModal());
  };
  const fechar = () => {
    dialogo.current?.close();
  };

  return (
    <section id="projetos" className="bg-papel py-28 md:py-40" aria-labelledby="t-projetos">
      <div className="contentor">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="t-projetos" className="titulo-lg md:col-span-7" data-revela>
            Projetos que mostram o que é possível criar.
          </h2>
          <p className="self-end leading-relaxed text-pedra md:col-span-4 md:col-start-9" data-sobe>
            Cinco mini-websites completos, criados pela ALTIVE como projetos conceptuais. Navegue neles como se fossem
            reais — no computador ou no telemóvel.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 md:mt-16 md:flex-row md:items-center md:justify-between" data-sobe>
          <div role="group" aria-label="Filtrar por setor" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {SETORES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={filtro === s.id}
                onClick={() => mudarFiltro(s.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                  filtro === s.id ? "bg-grafite text-papel" : "bg-nevoa text-grafite hover:bg-linha"
                }`}
              >
                {s.nome}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Pré-visualização" className="flex self-start rounded-full bg-nevoa p-1 text-sm md:self-auto">
            {(["desktop", "mobile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={disp === d}
                onClick={() => setDisp(d)}
                className={`rounded-full px-4 py-1.5 transition-colors duration-300 ${disp === d ? "bg-branco text-grafite shadow-sm" : "text-pedra"}`}
              >
                {d === "desktop" ? "Desktop" : "Mobile"}
              </button>
            ))}
          </div>
        </div>

        <ul ref={grelha} className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((p) => (
            <Cartao key={p.slug} p={p} disp={disp} abrir={abrir} />
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogo}
        onClose={() => setAberto(null)}
        onClick={(e) => e.target === dialogo.current && fechar()}
        aria-labelledby="modal-titulo"
        className="m-auto h-[min(92dvh,900px)] w-[min(96vw,1280px)] max-w-none overflow-hidden rounded-[24px] bg-papel p-0 text-grafite backdrop:bg-grafite/60 backdrop:backdrop-blur-sm"
      >
        {aberto && (
          <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha px-5 py-3">
              <div>
                <h3 id="modal-titulo" className="font-medium">{aberto.marca}</h3>
                <p className="text-xs text-pedra">Projeto conceptual ALTIVE · {aberto.setorNome}</p>
              </div>
              <div className="flex items-center gap-2">
                <div role="group" aria-label="Dispositivo" className="flex rounded-full bg-nevoa p-1 text-sm">
                  {(["desktop", "mobile"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={dispModal === d}
                      onClick={() => setDispModal(d)}
                      className={`rounded-full px-3 py-1 ${dispModal === d ? "bg-branco shadow-sm" : "text-pedra"}`}
                    >
                      {d === "desktop" ? "Desktop" : "Mobile"}
                    </button>
                  ))}
                </div>
                <Link prefetch={false} href={caminhoProjeto(aberto.slug)} className="btn btn-claro !py-2 text-sm">
                  Abrir em ecrã inteiro
                </Link>
                <button type="button" onClick={fechar} className="grid size-10 place-items-center rounded-full bg-nevoa" aria-label="Fechar pré-visualização">
                  ✕
                </button>
              </div>
            </div>
            <div className="grid flex-1 place-items-center overflow-hidden bg-nevoa p-4">
              {dispModal === "desktop" ? (
                <iframe src={comBase(caminhoProjeto(aberto.slug))} title={`${aberto.marca} — pré-visualização desktop`} className="h-full w-full rounded-xl border-0 bg-branco shadow-lg" />
              ) : (
                <div className="h-full max-h-[844px] rounded-[38px] bg-grafite p-2 shadow-xl" style={{ aspectRatio: "390/844" }}>
                  <iframe src={comBase(caminhoProjeto(aberto.slug))} title={`${aberto.marca} — pré-visualização telemóvel`} className="h-full w-full rounded-[30px] border-0 bg-branco" />
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
