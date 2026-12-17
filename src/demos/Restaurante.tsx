"use client";

import Link from "next/link";
import { useState } from "react";
import { Fraunces } from "next/font/google";
import { BarraConceptual, FormDemo, Moldura, NavDemo, RodapeDemo, type Tema } from "./comum";
import { caminhoProjeto, projetoPorSlug } from "@/lib/projetos";

const serif = Fraunces({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"] });
const p = projetoPorSlug("restaurante")!;
const tema: Tema = {
  fundo: "#16110e",
  texto: "#f3e9dc",
  suave: "#bfae9b",
  destaque: "#e0703a",
  destaqueTexto: "#16110e",
  linha: "#3a2f28",
};

const EMENTA: Record<string, { nome: string; desc: string; preco: string }[]> = {
  Entradas: [
    { nome: "Pão de fermentação lenta", desc: "Manteiga fumada e flor de sal", preco: "4,50 €" },
    { nome: "Polvo na brasa", desc: "Batata-doce assada e azeite de coentros", preco: "12,00 €" },
    { nome: "Cogumelos ao fogo", desc: "Gema curada e tomilho", preco: "9,50 €" },
  ],
  "Do fogo": [
    { nome: "Novilho maturado 400 g", desc: "Legumes da época na brasa", preco: "29,00 €" },
    { nome: "Robalo inteiro", desc: "Limão grelhado e ervas", preco: "24,00 €" },
    { nome: "Abóbora assada", desc: "Requeijão, avelã e mel de rosmaninho", preco: "16,00 €" },
  ],
  Sobremesas: [
    { nome: "Pudim de ovos", desc: "Caramelo queimado", preco: "6,00 €" },
    { nome: "Ananás na brasa", desc: "Gelado de baunilha", preco: "7,00 €" },
  ],
};

const Logo = (
  <span className={`${serif.className} text-xl`}>
    Brasa <span className="italic text-[#e0703a]">&</span> Sal
  </span>
);

function Chama() {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_65%,#ffb36b_0%,#e0703a_22%,#7a2e14_48%,#16110e_72%)]">
      <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_70%,rgba(255,210,140,.35),transparent_45%)]" />
    </div>
  );
}

function Inicio() {
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-24">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#e0703a]">Cozinha de fogo · Lisboa</p>
          <h1 className={`${serif.className} mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]`}>
            Tudo o que é bom <span className="italic">passa pelo fogo.</span>
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed" style={{ color: tema.suave }}>
            Produto português, brasa de azinho e uma mesa para partilhar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link prefetch={false} href={caminhoProjeto(p.slug, "reservar")} className="rounded-full bg-[#e0703a] px-6 py-3.5 font-medium text-[#16110e]">Reservar mesa</Link>
            <Link prefetch={false} href={caminhoProjeto(p.slug, "ementa")} className="rounded-full border border-[#3a2f28] px-6 py-3.5">Ver ementa</Link>
          </div>
        </div>
        <Chama />
      </section>
      <section className="border-t" style={{ borderColor: tema.linha }}>
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-16 md:grid-cols-3 md:px-8">
          {[["Ter–Sáb", "19h30 – 23h00"], ["Domingo", "12h30 – 15h30"], ["Grupos", "Até 20 pessoas"]].map(([a, b]) => (
            <div key={a}>
              <p className={`${serif.className} text-2xl`}>{a}</p>
              <p style={{ color: tema.suave }}>{b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Ementa() {
  const cats = Object.keys(EMENTA);
  const [cat, setCat] = useState(cats[0]);
  return (
    <section className="mx-auto max-w-[900px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${serif.className} text-[clamp(2.4rem,5vw,4rem)]`}>Ementa</h1>
      <div role="tablist" aria-label="Categorias" className="mt-8 flex gap-2 overflow-x-auto">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} type="button" onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-sm ${cat === c ? "bg-[#e0703a] text-[#16110e]" : "border border-[#3a2f28]"}`}>
            {c}
          </button>
        ))}
      </div>
      <ul role="tabpanel" className="mt-8 divide-y" style={{ borderColor: tema.linha }}>
        {EMENTA[cat].map((i) => (
          <li key={i.nome} className="flex items-baseline justify-between gap-6 py-5" style={{ borderColor: tema.linha }}>
            <div>
              <p className={`${serif.className} text-xl`}>{i.nome}</p>
              <p className="text-sm" style={{ color: tema.suave }}>{i.desc}</p>
            </div>
            <span className="shrink-0">{i.preco}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs" style={{ color: tema.suave }}>Preços ilustrativos · projeto conceptual</p>
    </section>
  );
}

function Espaco() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${serif.className} max-w-[16ch] text-[clamp(2.4rem,5vw,4rem)] leading-[1]`}>Uma sala à volta da brasa.</h1>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {["#3a2418", "#5a3420", "#2a1c14", "#7a4524"].map((c, i) => (
          <div key={c} className={`rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`} style={{ background: `radial-gradient(circle at 40% 30%, ${c}, #16110e)` }} />
        ))}
      </div>
      <p className="mt-10 max-w-[56ch] text-lg leading-relaxed" style={{ color: tema.suave }}>
        Quarenta lugares, uma cozinha aberta e um balcão onde se vê o fogo a trabalhar. Ideal para jantares a dois ou grupos pequenos.
      </p>
    </section>
  );
}

function Reservar() {
  const [pessoas, setPessoas] = useState(2);
  return (
    <section className="mx-auto max-w-[640px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${serif.className} text-[clamp(2.4rem,5vw,3.6rem)]`}>Reservar mesa</h1>
      <div className="mt-8 flex items-center gap-4">
        <span style={{ color: tema.suave }}>Pessoas</span>
        <button type="button" aria-label="Menos pessoas" onClick={() => setPessoas((n) => Math.max(1, n - 1))} className="grid size-10 place-items-center rounded-full border border-[#3a2f28]">−</button>
        <span className="w-6 text-center text-xl" aria-live="polite">{pessoas}</span>
        <button type="button" aria-label="Mais pessoas" onClick={() => setPessoas((n) => Math.min(20, n + 1))} className="grid size-10 place-items-center rounded-full border border-[#3a2f28]">+</button>
      </div>
      <div className="mt-6">
        <FormDemo
          tema={tema}
          campos={[
            { id: "r-data", rotulo: "Data", tipo: "date" },
            { id: "r-hora", rotulo: "Hora", opcoes: ["19:30", "20:00", "20:30", "21:00", "21:30"] },
            { id: "r-nome", rotulo: "Nome" },
            { id: "r-tel", rotulo: "Telemóvel", tipo: "tel" },
          ]}
          botao={`Reservar para ${pessoas}`}
          sucesso={`Mesa para ${pessoas} reservada (demonstração).`}
        />
      </div>
    </section>
  );
}

export default function Restaurante({ pagina }: { pagina: string }) {
  const Pagina = { "": Inicio, ementa: Ementa, espaco: Espaco, reservar: Reservar }[pagina] ?? Inicio;
  return (
    <Moldura tema={tema}>
      <BarraConceptual p={p} />
      <NavDemo p={p} atual={pagina} tema={tema} logo={Logo} cta={{ pagina: "reservar", texto: "Reservar" }} />
      <main><Pagina /></main>
      <RodapeDemo p={p} tema={tema} morada="Lisboa (morada fictícia)" />
    </Moldura>
  );
}
