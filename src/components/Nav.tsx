"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/#servicos", nome: "Serviços" },
  { href: "/#projetos", nome: "Projetos" },
  { href: "/#processo", nome: "Processo" },
  { href: "/#sobre", nome: "Sobre" },
  { href: "/#orcamento", nome: "Contacto" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[1.05rem] font-semibold tracking-[0.14em] ${className}`}>
      ALTIVE<span aria-hidden="true">.</span>
    </span>
  );
}

export default function Nav() {
  const [solida, setSolida] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const f = () => setSolida(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-grafite px-4 py-2 text-sm text-papel focus:translate-y-0"
      >
        Saltar para o conteúdo
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solida ? "bg-papel/80 shadow-[0_1px_0_rgba(23,23,23,0.06)] backdrop-blur-xl" : ""
        }`}
      >
        <nav className="contentor flex h-16 items-center justify-between md:h-[72px]" aria-label="Principal">
          <Link prefetch={false} href="/" aria-label="ALTIVE, início">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-8 text-[0.9rem] text-grafite md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link prefetch={false} href={l.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-grafite after:transition-transform after:duration-500 hover:after:scale-x-100">
                  {l.nome}
                </Link>
              </li>
            ))}
          </ul>
          <Link prefetch={false} href="/#orcamento" className="btn btn-escuro hidden !py-2.5 !pl-5 !pr-5 md:inline-flex">
            Pedir orçamento
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((a) => !a)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-px w-full bg-grafite transition-transform duration-500 ${aberto ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-full bg-grafite transition-transform duration-500 ${aberto ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="menu-movel"
        className={`fixed inset-0 z-40 flex flex-col bg-papel px-6 pb-10 pt-24 transition-[opacity,visibility] duration-500 md:hidden ${
          aberto ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-2">
          {LINKS.map((l, i) => (
            <li
              key={l.href}
              className="transition-[transform,opacity] duration-700"
              style={{
                transitionDelay: aberto ? `${80 + i * 50}ms` : "0ms",
                transform: aberto ? "none" : "translateY(16px)",
                opacity: aberto ? 1 : 0,
              }}
            >
              <Link prefetch={false} href={l.href} onClick={() => setAberto(false)} className="block py-2 text-[2.1rem] font-medium tracking-[-0.03em]">
                {l.nome}
              </Link>
            </li>
          ))}
        </ul>
        <Link prefetch={false} href="/#orcamento" onClick={() => setAberto(false)} className="btn btn-escuro mt-auto self-start">
          Pedir orçamento
          <span className="seta" aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}
