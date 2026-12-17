"use client";

import Link from "next/link";
import { useState } from "react";
import { Instrument_Serif, Manrope } from "next/font/google";
import { BarraConceptual, FormDemo, Moldura, NavDemo, RodapeDemo, type Tema } from "./comum";
import { caminhoProjeto, projetoPorSlug } from "@/lib/projetos";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500"] });
const p = projetoPorSlug("beleza")!;
const tema: Tema = {
  fundo: "#fbf5f2",
  texto: "#3b2522",
  suave: "#7a5d58",
  destaque: "#3b2522",
  destaqueTexto: "#fbf5f2",
  linha: "#ecdcd5",
};

const SERVICOS = [
  { cat: "Rosto", nome: "Limpeza de pele profunda", min: 60, preco: 55 },
  { cat: "Rosto", nome: "Tratamento hidratante", min: 45, preco: 45 },
  { cat: "Mãos", nome: "Manicure com verniz gel", min: 50, preco: 25 },
  { cat: "Mãos", nome: "Spa de mãos", min: 30, preco: 18 },
  { cat: "Olhar", nome: "Lifting de pestanas", min: 60, preco: 40 },
  { cat: "Olhar", nome: "Design de sobrancelhas", min: 30, preco: 15 },
];

const Logo = <span className={`${serif.className} text-2xl italic`}>Maison Véu</span>;

function Inicio() {
  return (
    <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[linear-gradient(170deg,#f3d9cf,#e4b9a9_60%,#c98f7d)]">
        <div className="absolute inset-x-[18%] bottom-0 top-[20%] rounded-t-full bg-white/25 backdrop-blur-sm" />
      </div>
      <div>
        <h1 className={`${serif.className} text-[clamp(3rem,7vw,6rem)] leading-[0.92]`}>
          O seu tempo, <span className="italic">o seu ritual.</span>
        </h1>
        <p className="mt-6 max-w-[38ch] text-lg leading-relaxed" style={{ color: tema.suave }}>
          Tratamentos de rosto, mãos e olhar num estúdio calmo, sem pressas.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link prefetch={false} href={caminhoProjeto(p.slug, "marcar")} className="rounded-full bg-[#3b2522] px-6 py-3.5 text-[#fbf5f2]">Marcar agora</Link>
          <Link prefetch={false} href={caminhoProjeto(p.slug, "servicos")} className="rounded-full border border-[#e2cbc2] px-6 py-3.5">Serviços e preços</Link>
        </div>
      </div>
    </section>
  );
}

function Servicos() {
  const cats = ["Todos", "Rosto", "Mãos", "Olhar"];
  const [cat, setCat] = useState("Todos");
  return (
    <section className="mx-auto max-w-[900px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${serif.className} text-[clamp(2.6rem,5vw,4rem)]`}>Serviços</h1>
      <div className="mt-6 flex gap-2 overflow-x-auto">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-sm ${cat === c ? "bg-[#3b2522] text-[#fbf5f2]" : "border border-[#e2cbc2]"}`}>{c}</button>
        ))}
      </div>
      <ul className="mt-8 divide-y" style={{ borderColor: tema.linha }}>
        {SERVICOS.filter((s) => cat === "Todos" || s.cat === cat).map((s) => (
          <li key={s.nome} className="flex items-center justify-between gap-4 py-5" style={{ borderColor: tema.linha }}>
            <div>
              <p className={`${serif.className} text-2xl`}>{s.nome}</p>
              <p className="text-sm" style={{ color: tema.suave }}>{s.min} min</p>
            </div>
            <div className="text-right">
              <p>{s.preco} €</p>
              <Link prefetch={false} href={caminhoProjeto(p.slug, "marcar")} className="text-sm underline underline-offset-4">Marcar</Link>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs" style={{ color: tema.suave }}>Preços ilustrativos · projeto conceptual</p>
    </section>
  );
}

function Estudio() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
      <h1 className={`${serif.className} max-w-[14ch] text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]`}>Um lugar para <span className="italic">abrandar.</span></h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {["#f0d6cc", "#e6c3b6", "#f6e6df"].map((c, i) => (
          <div key={c} className={`aspect-[3/4] ${i === 1 ? "rounded-t-full" : "rounded-3xl"}`} style={{ background: c }} />
        ))}
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[["Produtos", "Marcas veganas e dermatologicamente testadas."], ["Higiene", "Material esterilizado ou de uso único."], ["Cuidados", "Recomendações por escrito no fim de cada sessão."]].map(([t, d]) => (
          <div key={t}><p className={`${serif.className} text-2xl`}>{t}</p><p style={{ color: tema.suave }}>{d}</p></div>
        ))}
      </div>
    </section>
  );
}

function Marcar() {
  const [sel, setSel] = useState<string[]>([]);
  const escolhidos = SERVICOS.filter((s) => sel.includes(s.nome));
  const total = escolhidos.reduce((a, s) => a + s.preco, 0);
  const tempo = escolhidos.reduce((a, s) => a + s.min, 0);
  return (
    <section className="mx-auto grid max-w-[1000px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
      <div>
        <h1 className={`${serif.className} text-[clamp(2.6rem,5vw,4rem)]`}>Marcar</h1>
        <p className="mt-2" style={{ color: tema.suave }}>Escolha um ou mais serviços.</p>
        <ul className="mt-6 grid gap-2">
          {SERVICOS.map((s) => {
            const on = sel.includes(s.nome);
            return (
              <li key={s.nome}>
                <label className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 ${on ? "border-[#3b2522] bg-[#f3e4de]" : ""}`} style={on ? undefined : { borderColor: tema.linha }}>
                  <span className="flex items-center gap-3">
                    <input type="checkbox" checked={on} onChange={() => setSel((x) => (on ? x.filter((n) => n !== s.nome) : [...x, s.nome]))} className="accent-[#3b2522]" />
                    {s.nome}
                  </span>
                  <span className="text-sm">{s.preco} €</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="self-start rounded-3xl bg-white p-6">
        <p className="text-sm" style={{ color: tema.suave }} aria-live="polite">
          {escolhidos.length ? `${escolhidos.length} serviço(s) · ${tempo} min · ${total} €` : "Ainda não escolheu nenhum serviço."}
        </p>
        <div className="mt-5">
          <FormDemo
            tema={tema}
            campos={[{ id: "b-data", rotulo: "Dia preferido", tipo: "date" }, { id: "b-nome", rotulo: "Nome" }, { id: "b-tel", rotulo: "Telemóvel", tipo: "tel" }]}
            botao="Pedir marcação"
            sucesso="Pedido de marcação registado (demonstração)."
          />
        </div>
      </div>
    </section>
  );
}

export default function Beleza({ pagina }: { pagina: string }) {
  const Pagina = { "": Inicio, servicos: Servicos, estudio: Estudio, marcar: Marcar }[pagina] ?? Inicio;
  return (
    <Moldura tema={tema}>
      <div className={sans.className}>
        <BarraConceptual p={p} />
        <NavDemo p={p} atual={pagina} tema={tema} logo={Logo} cta={{ pagina: "marcar", texto: "Marcar" }} />
        <main><Pagina /></main>
        <RodapeDemo p={p} tema={tema} morada="Setúbal (morada fictícia)" />
      </div>
    </Moldura>
  );
}
