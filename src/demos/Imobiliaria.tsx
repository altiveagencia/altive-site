"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Archivo } from "next/font/google";
import { BarraConceptual, FormDemo, Moldura, NavDemo, RodapeDemo, type Tema } from "./comum";
import { caminhoProjeto, projetoPorSlug } from "@/lib/projetos";

const fonte = Archivo({ subsets: ["latin"], weight: ["400", "500", "700"] });
const p = projetoPorSlug("imobiliaria")!;
const tema: Tema = {
  fundo: "#f4f2ee",
  texto: "#1d2125",
  suave: "#59606a",
  destaque: "#1d2125",
  destaqueTexto: "#f4f2ee",
  linha: "#dcd8d0",
};

const IMOVEIS = [
  { id: 1, titulo: "T2 com varanda", zona: "Almada", tipo: "T2", preco: 265000, area: 84, cor: "#cfc6b6" },
  { id: 2, titulo: "Moradia T4 com jardim", zona: "Seixal", tipo: "T4", preco: 495000, area: 210, cor: "#b9c2c0" },
  { id: 3, titulo: "T1 renovado", zona: "Lisboa", tipo: "T1", preco: 289000, area: 52, cor: "#d8cfc4" },
  { id: 4, titulo: "T3 vista rio", zona: "Almada", tipo: "T3", preco: 389000, area: 118, cor: "#c4cbd1" },
  { id: 5, titulo: "T2 junto à praia", zona: "Costa da Caparica", tipo: "T2", preco: 335000, area: 76, cor: "#d9d2bf" },
  { id: 6, titulo: "T3 com terraço", zona: "Setúbal", tipo: "T3", preco: 279000, area: 125, cor: "#c9c1b8" },
];

const eur = (n: number) => n.toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

const Logo = (
  <span className="flex items-center gap-2 font-bold tracking-tight">
    <span className="h-3 w-6 rounded-t-full border-2 border-b-0 border-current" aria-hidden="true" />
    HORIZONTE
  </span>
);

function Casa({ cor, className = "" }: { cor: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(180deg, #eef0f1 0 55%, ${cor} 55%)` }}>
      <div className="absolute bottom-[45%] left-[18%] h-[32%] w-[64%] bg-white shadow-[0_20px_40px_-20px_rgba(0,0,0,.4)]">
        <div className="absolute inset-x-[10%] top-[22%] grid grid-cols-3 gap-[8%]">
          <span className="aspect-square bg-[#1d2125]/80" /><span className="aspect-square bg-[#1d2125]/80" /><span className="aspect-square bg-[#1d2125]/80" />
        </div>
      </div>
    </div>
  );
}

function Inicio() {
  return (
    <>
      <section className="relative">
        <Casa cor="#cfc6b6" className="h-[62vh] min-h-[420px]" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1200px] px-5 pb-10 md:px-8">
          <div className="max-w-[640px] rounded-3xl bg-[#f4f2ee] p-6 md:p-8">
            <h1 className="text-[clamp(2rem,4.5vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.04em]">A próxima casa começa com uma boa procura.</h1>
            <Link prefetch={false} href={caminhoProjeto(p.slug, "imoveis")} className="mt-6 inline-block rounded-full bg-[#1d2125] px-6 py-3.5 font-medium text-[#f4f2ee]">Ver imóveis</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <h2 className="text-2xl font-medium">Em destaque</h2>
        <Lista itens={IMOVEIS.slice(0, 3)} />
      </section>
    </>
  );
}

function Lista({ itens }: { itens: typeof IMOVEIS }) {
  return (
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {itens.map((i) => (
        <li key={i.id} className="group overflow-hidden rounded-2xl bg-white">
          <Casa cor={i.cor} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.02]" />
          <div className="p-5">
            <p className="text-sm" style={{ color: tema.suave }}>{i.zona} · {i.area} m²</p>
            <h3 className="mt-1 text-lg font-medium">{i.titulo}</h3>
            <p className="mt-2 font-bold">{eur(i.preco)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Imoveis() {
  const [tipo, setTipo] = useState("Todos");
  const [max, setMax] = useState(500000);
  const [zona, setZona] = useState("Todas");
  const zonas = ["Todas", ...Array.from(new Set(IMOVEIS.map((i) => i.zona)))];
  const lista = useMemo(
    () => IMOVEIS.filter((i) => (tipo === "Todos" || i.tipo === tipo) && i.preco <= max && (zona === "Todas" || i.zona === zona)),
    [tipo, max, zona],
  );
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
      <h1 className="text-[clamp(2rem,4vw,3rem)] font-medium tracking-[-0.04em]">Imóveis</h1>
      <div className="mt-6 grid gap-4 rounded-2xl bg-white p-5 md:grid-cols-3">
        <div>
          <span className="mb-2 block text-sm" style={{ color: tema.suave }}>Tipologia</span>
          <div className="flex flex-wrap gap-2">
            {["Todos", "T1", "T2", "T3", "T4"].map((t) => (
              <button key={t} type="button" aria-pressed={tipo === t} onClick={() => setTipo(t)} className={`rounded-full px-3 py-1.5 text-sm ${tipo === t ? "bg-[#1d2125] text-white" : "bg-[#f4f2ee]"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="i-max" className="mb-2 block text-sm" style={{ color: tema.suave }}>Preço máximo: <b className="text-[#1d2125]">{eur(max)}</b></label>
          <input id="i-max" type="range" min={200000} max={500000} step={10000} value={max} onChange={(e) => setMax(+e.target.value)} className="w-full accent-[#1d2125]" />
        </div>
        <div>
          <label htmlFor="i-zona" className="mb-2 block text-sm" style={{ color: tema.suave }}>Zona</label>
          <select id="i-zona" value={zona} onChange={(e) => setZona(e.target.value)} className="w-full rounded-xl border bg-transparent px-3 py-2" style={{ borderColor: tema.linha }}>
            {zonas.map((z) => <option key={z}>{z}</option>)}
          </select>
        </div>
      </div>
      <p className="mt-6 text-sm" aria-live="polite" style={{ color: tema.suave }}>{lista.length} {lista.length === 1 ? "imóvel" : "imóveis"} encontrados · dados fictícios</p>
      {lista.length ? <Lista itens={lista} /> : <p className="mt-8">Nenhum imóvel com estes filtros. Experimente aumentar o preço máximo.</p>}
    </section>
  );
}

function Vender() {
  return (
    <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
      <div>
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">Quer vender? Comece por saber quanto vale a sua casa.</h1>
        <ol className="mt-8 space-y-4">
          {["Avaliação gratuita no local", "Fotografia e anúncio profissional", "Acompanhamento até à escritura"].map((t, i) => (
            <li key={t} className="flex gap-4"><span className="font-bold">{i + 1}.</span>{t}</li>
          ))}
        </ol>
      </div>
      <FormDemo
        tema={tema}
        campos={[
          { id: "v-tipo", rotulo: "Tipo de imóvel", opcoes: ["Apartamento", "Moradia", "Terreno"] },
          { id: "v-zona", rotulo: "Localidade" },
          { id: "v-nome", rotulo: "Nome" },
          { id: "v-tel", rotulo: "Telemóvel", tipo: "tel" },
        ]}
        botao="Pedir avaliação"
        sucesso="Pedido de avaliação registado (demonstração)."
      />
    </section>
  );
}

function Contacto() {
  return (
    <section className="mx-auto max-w-[640px] px-5 py-14 md:px-8 md:py-20">
      <h1 className="text-[clamp(2rem,4vw,3rem)] font-medium tracking-[-0.04em]">Falemos.</h1>
      <p className="mb-8 mt-3" style={{ color: tema.suave }}>Respondemos no próprio dia útil.</p>
      <FormDemo
        tema={tema}
        campos={[{ id: "ct-nome", rotulo: "Nome" }, { id: "ct-email", rotulo: "E-mail", tipo: "email" }, { id: "ct-ass", rotulo: "Assunto", opcoes: ["Comprar", "Vender", "Arrendar", "Outro"] }]}
        botao="Enviar mensagem"
        sucesso="Mensagem enviada (demonstração)."
      />
    </section>
  );
}

export default function Imobiliaria({ pagina }: { pagina: string }) {
  const Pagina = { "": Inicio, imoveis: Imoveis, vender: Vender, contacto: Contacto }[pagina] ?? Inicio;
  return (
    <Moldura tema={tema}>
      <div className={fonte.className}>
        <BarraConceptual p={p} />
        <NavDemo p={p} atual={pagina} tema={tema} logo={Logo} cta={{ pagina: "contacto", texto: "Contactar" }} />
        <main><Pagina /></main>
        <RodapeDemo p={p} tema={tema} morada="Almada (morada fictícia)" />
      </div>
    </Moldura>
  );
}
