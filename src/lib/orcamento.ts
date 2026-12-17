import type { ServicoId } from "./servicos";

export const EVENTO_SERVICO = "altive:servico";

/** Abre a pesquisa de orçamento já com o serviço escolhido. */
export function pedirOrcamento(servico?: ServicoId) {
  if (servico) window.dispatchEvent(new CustomEvent(EVENTO_SERVICO, { detail: servico }));
  document.getElementById("orcamento")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
