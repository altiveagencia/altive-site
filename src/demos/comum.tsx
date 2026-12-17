"use client";

import Link from "next/link";
import { useState } from "react";
import { caminhoProjeto, type Projeto } from "@/lib/projetos";

export interface Tema {
  fundo: string;
  texto: string;
  suave: string; // texto secundário
  destaque: string; // botões
  destaqueTexto: string;
  linha: string;
  fonteTitulo?: string; // className de fonte
}

/** Faixa obrigatória: identifica o site como projeto conceptual da ALTIVE. */
export function BarraConceptual({ p }: { p: Projeto }) {
  return (
    <div className="relative z-50 flex items-center justify-center gap-3 bg-[#171717] px-4 py-2 text-center text-[12px] text-[#fafaf8]">
      <span>
        Projeto conceptual criado pela ALTIVE · {p.marca} não é um negócio real
      </span>
      <Link prefetch={false} href="/#projetos" target="_top" className="underline underline-offset-2">
        Voltar à ALTIVE
      </Link>
    </div>
  );
}

export function NavDemo({
  p,
  atual,
  tema,
  logo,
  cta,
}: {
  p: Projeto;
  atual: string;
  tema: Tema;
  logo: React.ReactNode;
  cta: { pagina: string; texto: string };
}) {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ borderColor: tema.linha, background: `color-mix(in srgb, ${tema.fundo} 88%, transparent)` }}>
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8" aria-label={`Navegação ${p.marca}`}>
        <Link prefetch={false} href={caminhoProjeto(p.slug)} className="shrink-0">{logo}</Link>
        <ul className="hidden items-center gap-7 text-[0.92rem] md:flex">
          {p.paginas
            .filter((pg) => pg.slug !== cta.pagina)
            .map((pg) => (
              <li key={pg.slug}>
                <Link prefetch={false}
                  href={caminhoProjeto(p.slug, pg.slug)}
                  aria-current={atual === pg.slug ? "page" : undefined}
                  className="py-2 transition-opacity hover:opacity-100"
                  style={{ opacity: atual === pg.slug ? 1 : 0.65 }}
                >
                  {pg.nome}
                </Link>
              </li>
            ))}
        </ul>
        <Link prefetch={false}
          href={caminhoProjeto(p.slug, cta.pagina)}
          className="hidden rounded-full px-5 py-2.5 text-[0.9rem] font-medium transition-transform hover:scale-[1.03] md:inline-block"
          style={{ background: tema.destaque, color: tema.destaqueTexto }}
        >
          {cta.texto}
        </Link>
        <button
          type="button"
          className="grid size-10 place-items-center md:hidden"
          aria-expanded={aberto}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((a) => !a)}
        >
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </nav>
      {aberto && (
        <ul className="border-t px-5 py-4 md:hidden" style={{ borderColor: tema.linha, background: tema.fundo }}>
          {p.paginas.map((pg) => (
            <li key={pg.slug}>
              <Link prefetch={false} href={caminhoProjeto(p.slug, pg.slug)} onClick={() => setAberto(false)} className="block py-2.5 text-lg">
                {pg.nome}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export function RodapeDemo({ p, tema, morada }: { p: Projeto; tema: Tema; morada: string }) {
  return (
    <footer className="border-t" style={{ borderColor: tema.linha }}>
      <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-12 text-sm md:grid-cols-3 md:px-8" style={{ color: tema.suave }}>
        <p className="font-medium" style={{ color: tema.texto }}>{p.marca}</p>
        <p>{morada}<br />Contactos fictícios · demonstração</p>
        <p className="md:text-right">
          Website conceptual desenhado por{" "}
          <Link prefetch={false} href="/" target="_top" className="underline underline-offset-2" style={{ color: tema.texto }}>ALTIVE</Link>
        </p>
      </div>
    </footer>
  );
}

/** Formulário de demonstração: valida e mostra uma confirmação, sem enviar nada. */
export function FormDemo({
  tema,
  campos,
  botao,
  sucesso,
}: {
  tema: Tema;
  campos: { id: string; rotulo: string; tipo?: string; opcoes?: string[] }[];
  botao: string;
  sucesso: string;
}) {
  const [enviado, setEnviado] = useState(false);
  if (enviado)
    return (
      <div role="status" className="rounded-2xl border p-6" style={{ borderColor: tema.linha }}>
        <p className="text-lg font-medium">{sucesso}</p>
        <p className="mt-2 text-sm" style={{ color: tema.suave }}>
          Isto é uma demonstração: num website real, o pedido chegaria ao negócio por e-mail ou WhatsApp.
        </p>
        <button type="button" className="mt-4 text-sm underline" onClick={() => setEnviado(false)}>Fazer outro pedido</button>
      </div>
    );
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if ((e.currentTarget as HTMLFormElement).reportValidity()) setEnviado(true);
      }}
    >
      {campos.map((c) => (
        <div key={c.id}>
          <label htmlFor={c.id} className="mb-1.5 block text-sm" style={{ color: tema.suave }}>{c.rotulo}</label>
          {c.opcoes ? (
            <select id={c.id} required className="w-full rounded-xl border bg-transparent px-4 py-3" style={{ borderColor: tema.linha }}>
              {c.opcoes.map((o) => <option key={o} style={{ color: "#171717" }}>{o}</option>)}
            </select>
          ) : (
            <input id={c.id} type={c.tipo ?? "text"} required className="w-full rounded-xl border bg-transparent px-4 py-3 outline-none" style={{ borderColor: tema.linha }} />
          )}
        </div>
      ))}
      <button type="submit" className="mt-2 rounded-full px-6 py-3.5 font-medium transition-transform hover:scale-[1.02]" style={{ background: tema.destaque, color: tema.destaqueTexto }}>
        {botao}
      </button>
    </form>
  );
}

export function Moldura({ tema, children }: { tema: Tema; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh" style={{ background: tema.fundo, color: tema.texto }}>
      {children}
    </div>
  );
}
