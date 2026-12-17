"use client";

import Link from "next/link";
import { useState } from "react";
import { Barlow_Condensed, Inter_Tight } from "next/font/google";
import { BarraConceptual, FormDemo, Moldura, NavDemo, RodapeDemo, type Tema } from "./comum";
import { caminhoProjeto, projetoPorSlug } from "@/lib/projetos";

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "700"] });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"] });
const p = projetoPorSlug("automovel")!;
const tema: Tema = {
  fundo: "#0f1012",
  texto: "#f2f2f0",
  suave: "#a2a3a7",
  destaque: "#f2f2f0",
  destaqueTexto: "#0f1012",
  linha: "#26282c",
};

const STOCK = [
  { id: 1, modelo: "Sedan Híbrido", ano: 2023, km: 18000, comb: "Híbrido", preco: 31900 },
  { id: 2, modelo: "SUV Compacto", ano: 2022, km: 32000, comb: "Gasolina", preco: 24500 },
  { id: 3, modelo: "Carrinha Familiar", ano: 2021, km: 61000, comb: "Diesel", preco: 19900 },
  { id: 4, modelo: "Citadino Elétrico", ano: 2024, km: 6000, comb: "Elétrico", preco: 27900 },
  { id: 5, modelo: "Coupé Desportivo", ano: 2020, km: 44000, comb: "Gasolina", preco: 42900 },
  { id: 6, modelo: "SUV Elétrico", ano: 2023, km: 21000, comb: "Elétrico", preco: 38900 },
];
const eur = (n: number) => n.toLocaleString("pt-PT", { maximumFractionDigits: 0 }) + " €";

const Logo = <span className={`${cond.className} text-2xl font-bold uppercase tracking-[0.08em]`}>Vértice</span>;

function Carro({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="carro" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a3d43" />
          <stop offset="1" stopColor="#16171a" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="148" rx="170" ry="8" fill="#000" opacity=".6" />
      <path d="M30 120 C40 95 70 88 110 84 L150 52 C165 42 240 40 265 52 L310 82 C350 86 372 96 374 120 Z" fill="url(#carro)" />
      <path d="M160 58 L150 82 L300 82 L262 58 C240 48 180 48 160 58Z" fill="#7b8089" opacity=".5" />
      <circle cx="110" cy="122" r="22" fill="#0b0c0e" stroke="#555" strokeWidth="4" />
      <circle cx="300" cy="122" r="22" fill="#0b0c0e" stroke="#555" strokeWidth="4" />
    </svg>
  );
}

function Inicio() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${cond.className} text-[clamp(3.4rem,10vw,9rem)] font-bold uppercase leading-[0.85]`}>
        Conduza <br /> o próximo.
      </h1>
      <Carro className="mx-auto mt-4 w-full max-w-[880px]" />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t pt-6" style={{ borderColor: tema.linha }}>
        <p className="max-w-[46ch]" style={{ color: tema.suave }}>Usados selecionados, com garantia, revisão feita e financiamento à medida.</p>
        <div className="flex gap-3">
          <Link prefetch={false} href={caminhoProjeto(p.slug, "stock")} className="rounded-full bg-[#f2f2f0] px-6 py-3.5 font-medium text-[#0f1012]">Ver stock</Link>
          <Link prefetch={false} href={caminhoProjeto(p.slug, "financiamento")} className="rounded-full border border-[#3a3c40] px-6 py-3.5">Simular prestação</Link>
        </div>
      </div>
    </section>
  );
}

function Stock() {
  const [comb, setComb] = useState("Todos");
  const [ordem, setOrdem] = useState("preco");
  const lista = STOCK.filter((c) => comb === "Todos" || c.comb === comb).sort((a, b) => (ordem === "preco" ? a.preco - b.preco : b.ano - a.ano));
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
      <h1 className={`${cond.className} text-6xl font-bold uppercase`}>Stock</h1>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {["Todos", "Gasolina", "Diesel", "Híbrido", "Elétrico"].map((c) => (
            <button key={c} type="button" aria-pressed={comb === c} onClick={() => setComb(c)} className={`rounded-full px-4 py-2 text-sm ${comb === c ? "bg-[#f2f2f0] text-[#0f1012]" : "border border-[#3a3c40]"}`}>{c}</button>
          ))}
        </div>
        <label className="text-sm" style={{ color: tema.suave }}>
          Ordenar{" "}
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)} className="ml-1 rounded-lg border border-[#3a3c40] bg-[#0f1012] px-2 py-1 text-[#f2f2f0]">
            <option value="preco">Preço</option>
            <option value="ano">Mais recentes</option>
          </select>
        </label>
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {lista.map((c) => (
          <li key={c.id} className="rounded-2xl border p-5 transition-colors hover:border-[#5a5c60]" style={{ borderColor: tema.linha }}>
            <Carro className="w-full" />
            <h3 className={`${cond.className} mt-3 text-2xl font-bold uppercase`}>{c.modelo}</h3>
            <p className="text-sm" style={{ color: tema.suave }}>{c.ano} · {c.km.toLocaleString("pt-PT")} km · {c.comb}</p>
            <p className="mt-3 text-xl font-medium">{eur(c.preco)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs" style={{ color: tema.suave }}>Viaturas e preços fictícios · projeto conceptual</p>
    </section>
  );
}

function Financiamento() {
  const [valor, setValor] = useState(25000);
  const [entrada, setEntrada] = useState(5000);
  const [meses, setMeses] = useState(72);
  const taeg = 0.079; // taxa ilustrativa
  const i = taeg / 12;
  const capital = Math.max(0, valor - entrada);
  const prest = capital ? (capital * i) / (1 - Math.pow(1 + i, -meses)) : 0;
  return (
    <section className="mx-auto grid max-w-[1100px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
      <div>
        <h1 className={`${cond.className} text-6xl font-bold uppercase leading-[0.9]`}>Simulador de prestação</h1>
        <div className="mt-8 space-y-6">
          {[
            { id: "f-valor", rot: "Valor da viatura", v: valor, set: setValor, min: 8000, max: 60000, step: 500, fmt: eur },
            { id: "f-entrada", rot: "Entrada", v: entrada, set: setEntrada, min: 0, max: 20000, step: 500, fmt: eur },
            { id: "f-meses", rot: "Prazo", v: meses, set: setMeses, min: 24, max: 96, step: 12, fmt: (n: number) => `${n} meses` },
          ].map((c) => (
            <div key={c.id}>
              <label htmlFor={c.id} className="flex justify-between text-sm" style={{ color: tema.suave }}>
                {c.rot} <b className="text-[#f2f2f0]">{c.fmt(c.v)}</b>
              </label>
              <input id={c.id} type="range" min={c.min} max={c.max} step={c.step} value={c.v} onChange={(e) => c.set(+e.target.value)} className="mt-2 w-full accent-[#f2f2f0]" />
            </div>
          ))}
        </div>
      </div>
      <div className="self-center rounded-3xl bg-[#f2f2f0] p-8 text-[#0f1012]">
        <p className="text-sm">Prestação estimada</p>
        <p className={`${cond.className} text-7xl font-bold`} aria-live="polite">{prest.toFixed(0)} €<span className="text-2xl">/mês</span></p>
        <p className="mt-3 text-sm text-[#55575c]">Simulação ilustrativa com TAEG fictícia de 7,9 %. Não constitui proposta de crédito.</p>
        <Link prefetch={false} href={caminhoProjeto(p.slug, "test-drive")} className="mt-6 inline-block rounded-full bg-[#0f1012] px-6 py-3.5 text-[#f2f2f0]">Marcar test drive</Link>
      </div>
    </section>
  );
}

function TestDrive() {
  return (
    <section className="mx-auto max-w-[640px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${cond.className} text-6xl font-bold uppercase`}>Test drive</h1>
      <div className="mt-8">
        <FormDemo
          tema={tema}
          campos={[
            { id: "t-carro", rotulo: "Viatura", opcoes: STOCK.map((c) => c.modelo) },
            { id: "t-data", rotulo: "Data", tipo: "date" },
            { id: "t-nome", rotulo: "Nome" },
            { id: "t-tel", rotulo: "Telemóvel", tipo: "tel" },
          ]}
          botao="Marcar test drive"
          sucesso="Test drive marcado (demonstração)."
        />
      </div>
    </section>
  );
}

export default function Automovel({ pagina }: { pagina: string }) {
  const Pagina = { "": Inicio, stock: Stock, financiamento: Financiamento, "test-drive": TestDrive }[pagina] ?? Inicio;
  return (
    <Moldura tema={tema}>
      <div className={sans.className}>
        <BarraConceptual p={p} />
        <NavDemo p={p} atual={pagina} tema={tema} logo={Logo} cta={{ pagina: "test-drive", texto: "Test drive" }} />
        <main><Pagina /></main>
        <RodapeDemo p={p} tema={tema} morada="Setúbal (morada fictícia)" />
      </div>
    </Moldura>
  );
}
