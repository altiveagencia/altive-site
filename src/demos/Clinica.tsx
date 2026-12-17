"use client";

import Link from "next/link";
import { useState } from "react";
import { Manrope } from "next/font/google";
import { BarraConceptual, FormDemo, Moldura, NavDemo, RodapeDemo, type Tema } from "./comum";
import { caminhoProjeto, projetoPorSlug } from "@/lib/projetos";

const fonte = Manrope({ subsets: ["latin"], weight: ["400", "500", "700"] });
const p = projetoPorSlug("clinica-dentaria")!;
const tema: Tema = {
  fundo: "#f7faf9",
  texto: "#14302c",
  suave: "#4b625e",
  destaque: "#1f5b54",
  destaqueTexto: "#ffffff",
  linha: "#dbe6e3",
};

const TRATAMENTOS = [
  { nome: "Check-up e higiene", duracao: "45 min", texto: "Avaliação completa, limpeza e plano de cuidados." },
  { nome: "Branqueamento", duracao: "60 min", texto: "Um sorriso mais claro, com acompanhamento profissional." },
  { nome: "Ortodontia invisível", duracao: "Plano à medida", texto: "Alinhadores transparentes, discretos e removíveis." },
  { nome: "Implantes", duracao: "Plano à medida", texto: "Recuperar a função e a confiança ao sorrir." },
  { nome: "Odontopediatria", duracao: "30 min", texto: "Consultas pensadas para os mais pequenos." },
  { nome: "Urgências", duracao: "No próprio dia", texto: "Dor ou trauma? Ligue e encontramos um horário." },
];

const Logo = (
  <span className="flex items-center gap-2 text-lg font-bold tracking-tight">
    <span className="grid size-7 place-items-center rounded-full bg-[#1f5b54] text-[11px] text-white">L</span>
    Lumen
  </span>
);

function Sorriso() {
  // Ilustração abstrata (sem fotografia): arco do sorriso em camadas
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[radial-gradient(120%_80%_at_70%_20%,#ffffff,#d7ebe6_55%,#b5d6cf)]">
      <div className="absolute left-1/2 top-[38%] h-[46%] w-[78%] -translate-x-1/2 rounded-b-full border-[14px] border-t-0 border-white/90 shadow-[0_30px_60px_-30px_rgba(20,48,44,.5)]" />
      <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/85 p-4 backdrop-blur">
        <p className="text-sm font-medium">Próxima vaga</p>
        <p className="text-sm text-[#4b625e]">Amanhã · 10:30 · Check-up</p>
      </div>
    </div>
  );
}

function Inicio() {
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24">
        <div>
          <p className="text-sm font-medium text-[#1f5b54]">Clínica dentária · Almada</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.04em]">Sorrir é viver melhor.</h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed" style={{ color: tema.suave }}>
            Medicina dentária com tempo, explicação e conforto. Marque a sua consulta em menos de um minuto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link prefetch={false} href={caminhoProjeto(p.slug, "marcar")} className="rounded-full bg-[#1f5b54] px-6 py-3.5 font-medium text-white">Marcar consulta</Link>
            <Link prefetch={false} href={caminhoProjeto(p.slug, "tratamentos")} className="rounded-full border border-[#c9dbd7] px-6 py-3.5 font-medium">Ver tratamentos</Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm" style={{ color: tema.suave }}>
            <li>✓ Acordos com seguros</li>
            <li>✓ Estacionamento próprio</li>
            <li>✓ Urgências no próprio dia</li>
          </ul>
        </div>
        <Sorriso />
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <h2 className="text-3xl font-medium tracking-[-0.03em]">Tratamentos mais procurados</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRATAMENTOS.slice(0, 3).map((t) => (
              <article key={t.nome} className="rounded-2xl border p-6" style={{ borderColor: tema.linha }}>
                <h3 className="text-lg font-medium">{t.nome}</h3>
                <p className="mt-2 text-sm" style={{ color: tema.suave }}>{t.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Tratamentos() {
  const [aberto, setAberto] = useState(0);
  return (
    <section className="mx-auto max-w-[900px] px-5 py-14 md:px-8 md:py-20">
      <h1 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium tracking-[-0.04em]">Tratamentos</h1>
      <p className="mt-3 text-lg" style={{ color: tema.suave }}>Toque num tratamento para saber mais.</p>
      <ul className="mt-10 divide-y border-y" style={{ borderColor: tema.linha }}>
        {TRATAMENTOS.map((t, i) => (
          <li key={t.nome} style={{ borderColor: tema.linha }}>
            <button type="button" className="flex w-full items-center justify-between py-5 text-left" aria-expanded={aberto === i} onClick={() => setAberto(aberto === i ? -1 : i)}>
              <span className="text-xl font-medium">{t.nome}</span>
              <span className="text-2xl transition-transform" style={{ transform: aberto === i ? "rotate(45deg)" : "none" }} aria-hidden="true">+</span>
            </button>
            {aberto === i && (
              <div className="pb-6">
                <p style={{ color: tema.suave }}>{t.texto}</p>
                <p className="mt-2 text-sm">Duração: {t.duracao}</p>
                <Link prefetch={false} href={caminhoProjeto(p.slug, "marcar")} className="mt-4 inline-block text-sm font-medium text-[#1f5b54] underline underline-offset-4">Marcar este tratamento</Link>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function AClinica() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
      <h1 className="max-w-[18ch] text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.04em]">Um espaço pensado para se sentir tranquilo.</h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {["Receção", "Gabinete 1", "Sala de espera"].map((s, i) => (
          <div key={s} className="flex aspect-[4/3] items-end rounded-2xl p-5" style={{ background: ["#dcebe7", "#c8e0da", "#e8f1ef"][i] }}>
            <span className="rounded-full bg-white/80 px-3 py-1 text-sm">{s}</span>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <p className="text-lg leading-relaxed" style={{ color: tema.suave }}>
          Explicamos cada passo antes de começar e damos-lhe sempre um orçamento por escrito. Sem pressas e sem surpresas.
        </p>
        <ul className="space-y-3">
          <li>Seg a Sex · 9h00 – 20h00</li>
          <li>Sábado · 9h00 – 13h00</li>
          <li>Rua Exemplo, 00 · Almada (morada fictícia)</li>
        </ul>
      </div>
    </section>
  );
}

const HORAS = ["09:00", "09:45", "10:30", "11:15", "14:00", "15:30", "16:15", "17:45"];

function Marcar() {
  const [passo, setPasso] = useState(0);
  const [trat, setTrat] = useState("");
  const [dia, setDia] = useState(0);
  const [hora, setHora] = useState("");
  const dias = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });
  return (
    <section className="mx-auto max-w-[760px] px-5 py-14 md:px-8 md:py-20">
      <p className="text-sm font-medium text-[#1f5b54]">Passo {Math.min(passo + 1, 3)} de 3</p>
      <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-medium tracking-[-0.04em]">Marcar consulta</h1>
      {passo === 0 && (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {TRATAMENTOS.map((t) => (
            <button key={t.nome} type="button" onClick={() => { setTrat(t.nome); setPasso(1); }} className="rounded-2xl border p-5 text-left transition-colors hover:border-[#1f5b54]" style={{ borderColor: tema.linha }}>
              <span className="font-medium">{t.nome}</span>
              <span className="block text-sm" style={{ color: tema.suave }}>{t.duracao}</span>
            </button>
          ))}
        </div>
      )}
      {passo === 1 && (
        <div className="mt-8">
          <p className="mb-3 text-sm" style={{ color: tema.suave }}>{trat} · escolha o dia e a hora</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {dias.map((d, i) => (
              <button key={i} type="button" onClick={() => setDia(i)} className={`min-w-[72px] rounded-2xl border px-3 py-3 text-center ${dia === i ? "border-[#1f5b54] bg-[#1f5b54] text-white" : ""}`} style={dia === i ? undefined : { borderColor: tema.linha }}>
                <span className="block text-xs capitalize">{d.toLocaleDateString("pt-PT", { weekday: "short" })}</span>
                <span className="text-lg font-medium">{d.getDate()}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {HORAS.map((h) => (
              <button key={h} type="button" onClick={() => setHora(h)} className={`rounded-xl border py-2.5 text-sm ${hora === h ? "border-[#1f5b54] bg-[#e3efec]" : ""}`} style={hora === h ? undefined : { borderColor: tema.linha }}>
                {h}
              </button>
            ))}
          </div>
          <button type="button" disabled={!hora} onClick={() => setPasso(2)} className="mt-6 rounded-full bg-[#1f5b54] px-6 py-3.5 font-medium text-white disabled:opacity-40">Continuar</button>
        </div>
      )}
      {passo === 2 && (
        <div className="mt-8">
          <p className="mb-5 rounded-2xl bg-[#e3efec] p-4 text-sm">
            {trat} · {dias[dia].toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" })} às {hora}
          </p>
          <FormDemo
            tema={tema}
            campos={[{ id: "c-nome", rotulo: "Nome" }, { id: "c-tel", rotulo: "Telemóvel", tipo: "tel" }]}
            botao="Confirmar marcação"
            sucesso="Marcação registada (demonstração)."
          />
        </div>
      )}
    </section>
  );
}

export default function Clinica({ pagina }: { pagina: string }) {
  const Pagina = { "": Inicio, tratamentos: Tratamentos, clinica: AClinica, marcar: Marcar }[pagina] ?? Inicio;
  return (
    <Moldura tema={tema}>
      <div className={fonte.className}>
        <BarraConceptual p={p} />
        <NavDemo p={p} atual={pagina} tema={tema} logo={Logo} cta={{ pagina: "marcar", texto: "Marcar consulta" }} />
        <main><Pagina /></main>
        <RodapeDemo p={p} tema={tema} morada="Almada (morada fictícia)" />
      </div>
    </Moldura>
  );
}
