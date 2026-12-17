"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { EVENTO_SERVICO } from "@/lib/orcamento";
import { SERVICOS, type ServicoId } from "@/lib/servicos";
import { CONTACTOS_PROVISORIOS, EMAIL, linkWhatsApp } from "@/lib/config";

/**
 * Pesquisa de orçamento em 5 passos. No fim gera uma mensagem já escrita
 * e abre o WhatsApp da ALTIVE (ou o e-mail, como alternativa).
 * Funciona sem servidor: ideal para alojamento estático.
 */

interface Opcao {
  valor: string;
  nome: string;
}
interface Pergunta {
  id: "negocio" | "servico" | "situacao" | "prazo";
  titulo: string;
  opcoes: Opcao[];
}

const PERGUNTAS: Pergunta[] = [
  {
    id: "negocio",
    titulo: "Qual é o seu tipo de negócio?",
    opcoes: [
      { valor: "Clínica ou saúde", nome: "Clínica ou saúde" },
      { valor: "Restauração", nome: "Restaurante ou café" },
      { valor: "Imobiliária", nome: "Imobiliária" },
      { valor: "Beleza e bem-estar", nome: "Beleza e bem-estar" },
      { valor: "Automóvel", nome: "Automóvel" },
      { valor: "Outro", nome: "Outro setor" },
    ],
  },
  {
    id: "servico",
    titulo: "Do que precisa?",
    opcoes: [
      ...SERVICOS.map((s) => ({ valor: s.id, nome: s.nome })),
      { valor: "nao-sei", nome: "Ainda não sei, quero ajuda" },
    ],
  },
  {
    id: "situacao",
    titulo: "Hoje, como está a sua presença online?",
    opcoes: [
      { valor: "Não tenho website", nome: "Não tenho website" },
      { valor: "Só tenho redes sociais", nome: "Só tenho redes sociais" },
      { valor: "Tenho website, mas está desatualizado", nome: "Tenho website, mas está desatualizado" },
      { valor: "Tenho website e quero algo novo", nome: "Tenho website e quero algo novo" },
    ],
  },
  {
    id: "prazo",
    titulo: "Para quando precisa?",
    opcoes: [
      { valor: "O mais rápido possível", nome: "O mais rápido possível" },
      { valor: "Nos próximos 1 a 2 meses", nome: "Nos próximos 1 a 2 meses" },
      { valor: "Sem pressa, estou a avaliar", nome: "Sem pressa, estou a avaliar" },
    ],
  },
];

type Respostas = Partial<Record<Pergunta["id"], string>>;

function nomeServico(v?: string) {
  if (!v) return "";
  if (v === "nao-sei") return "Ainda não sei — gostava de uma recomendação";
  return SERVICOS.find((s) => s.id === v)?.nome ?? v;
}

export default function Pesquisa() {
  const [passo, setPasso] = useState(0); // 0..3 perguntas, 4 = dados, 5 = resumo
  const [r, setR] = useState<Respostas>({});
  const [nome, setNome] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [local, setLocal] = useState("");
  const [nota, setNota] = useState("");
  const [erro, setErro] = useState("");
  const painel = useRef<HTMLDivElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const uid = useId();
  const total = PERGUNTAS.length + 1;

  // Pré-seleção vinda dos botões "Pedir orçamento" dos serviços
  useEffect(() => {
    const f = (e: Event) => {
      const s = (e as CustomEvent<ServicoId>).detail;
      setR((x) => ({ ...x, servico: s }));
      setPasso((p) => (p <= 1 ? (r.negocio ? 2 : 0) : p));
    };
    window.addEventListener(EVENTO_SERVICO, f);
    return () => window.removeEventListener(EVENTO_SERVICO, f);
  }, [r.negocio]);

  // Transição entre passos + foco no título (acessibilidade)
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    if (painel.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(painel.current, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" });
    }
    titulo.current?.focus({ preventScroll: true });
  }, [passo]);

  const escolher = (id: Pergunta["id"], valor: string) => {
    setR((x) => ({ ...x, [id]: valor }));
    setTimeout(() => setPasso((p) => p + 1), 180);
  };

  const mensagem = () =>
    [
      `Olá ALTIVE! Chamo-me ${nome.trim()}${empresa.trim() ? `, da ${empresa.trim()}` : ""}.`,
      "Gostava de pedir um orçamento:",
      `• Negócio: ${r.negocio ?? "-"}`,
      `• Preciso de: ${nomeServico(r.servico)}`,
      `• Situação atual: ${r.situacao ?? "-"}`,
      `• Prazo: ${r.prazo ?? "-"}`,
      local.trim() ? `• Localidade: ${local.trim()}` : "",
      nota.trim() ? `• Notas: ${nota.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const continuar = (e: React.FormEvent) => {
    e.preventDefault();
    if (nome.trim().length < 2) {
      setErro("Indique o seu nome para sabermos como o tratar.");
      return;
    }
    setErro("");
    setPasso(PERGUNTAS.length + 1);
  };

  const recomecar = () => {
    setR({});
    setPasso(0);
  };

  const progresso = Math.min(passo, total) / total;
  const pergunta = PERGUNTAS[passo];

  return (
    <section id="orcamento" className="bg-papel py-28 md:py-40" aria-labelledby="t-orc">
      <div className="contentor grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="t-orc" className="titulo-lg" data-revela>Vamos falar sobre o seu projeto.</h2>
          <p className="mt-6 max-w-[40ch] leading-relaxed text-pedra" data-sobe>
            Responda a 5 perguntas rápidas. No fim, a sua mensagem fica pronta a enviar pelo WhatsApp — e respondemos
            com uma proposta à medida.
          </p>
          <ul className="mt-10 space-y-3 text-[0.95rem]" data-sobe>
            {["Menos de 1 minuto", "Sem compromisso", "Resposta com proposta e prazo"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-5 place-items-center rounded-full bg-grafite text-[10px] text-papel" aria-hidden="true">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6 md:col-start-7" data-sobe>
          <div className="overflow-hidden rounded-[28px] border border-linha bg-branco shadow-[0_40px_80px_-50px_rgba(23,23,23,0.35)]">
            <div className="flex items-center justify-between gap-4 border-b border-linha px-6 py-4 md:px-8">
              <span className="text-sm text-pedra" aria-live="polite">
                {passo < total ? `Passo ${passo + 1} de ${total}` : "Mensagem pronta"}
              </span>
              <div className="h-1 w-32 overflow-hidden rounded-full bg-nevoa" aria-hidden="true">
                <div className="h-full origin-left rounded-full bg-grafite transition-transform duration-700 ease-[var(--ease-suave)]" style={{ transform: `scaleX(${passo >= total ? 1 : progresso})` }} />
              </div>
            </div>

            <div ref={painel} className="min-h-[460px] p-6 md:p-8">
              {pergunta && (
                <fieldset>
                  <legend>
                    <h3 ref={titulo} tabIndex={-1} className="text-2xl font-medium tracking-[-0.025em] outline-none">
                      {pergunta.titulo}
                    </h3>
                  </legend>
                  <div className="mt-6 grid gap-2.5">
                    {pergunta.opcoes.map((o) => {
                      const ativo = r[pergunta.id] === o.valor;
                      return (
                        <label
                          key={o.valor}
                          className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition-[background-color,border-color,color] duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-grafite ${
                            ativo ? "border-grafite bg-grafite text-papel" : "border-linha hover:border-grafite"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`${uid}-${pergunta.id}`}
                            value={o.valor}
                            checked={ativo}
                            onChange={() => escolher(pergunta.id, o.valor)}
                            className="sr-only"
                          />
                          <span>{o.nome}</span>
                          <span className={`transition-transform duration-300 group-hover:translate-x-1 ${ativo ? "" : "text-cinza"}`} aria-hidden="true">→</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {passo === PERGUNTAS.length && (
                <form onSubmit={continuar} noValidate>
                  <h3 ref={titulo} tabIndex={-1} className="text-2xl font-medium tracking-[-0.025em] outline-none">
                    Por fim, como se chama?
                  </h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Campo id="p-nome" rotulo="O seu nome" valor={nome} onChange={setNome} obrigatorio autoComplete="name" erro={erro} />
                    <Campo id="p-empresa" rotulo="Nome do negócio (opcional)" valor={empresa} onChange={setEmpresa} autoComplete="organization" />
                    <Campo id="p-local" rotulo="Localidade (opcional)" valor={local} onChange={setLocal} autoComplete="address-level2" />
                    <div className="sm:col-span-2">
                      <label htmlFor="p-nota" className="mb-1.5 block text-sm text-pedra">Algo mais que queira dizer? (opcional)</label>
                      <textarea
                        id="p-nota"
                        value={nota}
                        onChange={(e) => setNota(e.target.value)}
                        rows={3}
                        maxLength={400}
                        className="w-full resize-none rounded-2xl border border-linha bg-papel px-4 py-3 outline-none transition-colors focus:border-grafite"
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-escuro mt-6">
                    Ver a minha mensagem
                    <span className="seta" aria-hidden="true">→</span>
                  </button>
                </form>
              )}

              {passo > PERGUNTAS.length && (
                <div>
                  <h3 ref={titulo} tabIndex={-1} className="text-2xl font-medium tracking-[-0.025em] outline-none">
                    A sua mensagem está pronta.
                  </h3>
                  <p className="mt-2 text-pedra">Confirme e envie pelo WhatsApp. Pode editá-la antes de enviar.</p>
                  <pre className="mt-6 whitespace-pre-wrap rounded-2xl bg-nevoa p-5 font-sans text-[0.95rem] leading-relaxed">
                    {mensagem()}
                  </pre>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a href={linkWhatsApp(mensagem())} target="_blank" rel="noopener noreferrer" className="btn btn-escuro">
                      Enviar pelo WhatsApp
                      <span className="seta" aria-hidden="true">→</span>
                    </a>
                    <a
                      href={`mailto:${EMAIL}?subject=${encodeURIComponent("Pedido de orçamento")}&body=${encodeURIComponent(mensagem())}`}
                      className="btn btn-claro"
                    >
                      Prefiro e-mail
                    </a>
                  </div>
                  {CONTACTOS_PROVISORIOS && (
                    <p className="mt-4 text-xs text-pedra">Protótipo: o número de WhatsApp e o e-mail ainda são provisórios.</p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-linha px-6 py-4 text-sm md:px-8">
              <button
                type="button"
                onClick={() => setPasso((p) => Math.max(0, p - 1))}
                disabled={passo === 0}
                className="text-pedra transition-colors hover:text-grafite disabled:opacity-0"
              >
                ← Voltar
              </button>
              {passo > 0 && (
                <button type="button" onClick={recomecar} className="text-pedra transition-colors hover:text-grafite">
                  Recomeçar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Campo(props: {
  id: string;
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  obrigatorio?: boolean;
  autoComplete?: string;
  erro?: string;
}) {
  const { id, rotulo, valor, onChange, obrigatorio, autoComplete, erro } = props;
  return (
    <div className={obrigatorio ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block text-sm text-pedra">{rotulo}</label>
      <input
        id={id}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        required={obrigatorio}
        aria-invalid={obrigatorio && !!erro}
        aria-describedby={obrigatorio && erro ? `${id}-erro` : undefined}
        autoComplete={autoComplete}
        maxLength={80}
        className="w-full rounded-2xl border border-linha bg-papel px-4 py-3 outline-none transition-colors focus:border-grafite aria-[invalid=true]:border-[#b3261e]"
      />
      {obrigatorio && erro && (
        <p id={`${id}-erro`} className="mt-1.5 text-sm text-[#b3261e]">{erro}</p>
      )}
    </div>
  );
}
