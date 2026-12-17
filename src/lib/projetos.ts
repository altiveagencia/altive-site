/**
 * Projetos demonstrativos da ALTIVE.
 * TODOS são projetos conceptuais criados pela ALTIVE — não são clientes
 * nem negócios reais. Esta indicação aparece em cada mini-site.
 */
export type Setor = "clinica" | "restaurante" | "imobiliaria" | "beleza" | "automovel";

export interface Pagina {
  slug: string; // "" = início
  nome: string;
}

export interface Projeto {
  slug: string;
  setor: Setor;
  setorNome: string;
  marca: string;
  resumo: string;
  destaques: string[];
  paginas: Pagina[];
  cor: string; // cor de fundo do cartão
  tinta: string; // cor do texto no cartão
}

export const SETORES: { id: Setor | "todos"; nome: string }[] = [
  { id: "todos", nome: "Todos" },
  { id: "clinica", nome: "Clínica" },
  { id: "restaurante", nome: "Restaurante" },
  { id: "imobiliaria", nome: "Imobiliária" },
  { id: "beleza", nome: "Beleza" },
  { id: "automovel", nome: "Automóvel" },
];

export const PROJETOS: Projeto[] = [
  {
    slug: "clinica-dentaria",
    setor: "clinica",
    setorNome: "Clínica dentária",
    marca: "Clínica Lumen",
    resumo: "Website para clínica dentária, com foco na confiança, no cuidado e na marcação simples.",
    destaques: ["Marcação online em 3 passos", "Tratamentos explicados", "Equipa e espaço"],
    paginas: [
      { slug: "", nome: "Início" },
      { slug: "tratamentos", nome: "Tratamentos" },
      { slug: "clinica", nome: "A clínica" },
      { slug: "marcar", nome: "Marcar consulta" },
    ],
    cor: "#e9f0ee",
    tinta: "#16302d",
  },
  {
    slug: "restaurante",
    setor: "restaurante",
    setorNome: "Restaurante",
    marca: "Brasa & Sal",
    resumo: "Restaurante de cozinha de fogo. Ementa por categorias, ambiente e reservas.",
    destaques: ["Ementa interativa", "Reserva de mesa", "Galeria do espaço"],
    paginas: [
      { slug: "", nome: "Início" },
      { slug: "ementa", nome: "Ementa" },
      { slug: "espaco", nome: "O espaço" },
      { slug: "reservar", nome: "Reservar" },
    ],
    cor: "#1c1612",
    tinta: "#f3e9dc",
  },
  {
    slug: "imobiliaria",
    setor: "imobiliaria",
    setorNome: "Imobiliária",
    marca: "Horizonte Imóveis",
    resumo: "Imobiliária com pesquisa de imóveis por tipologia, preço e zona.",
    destaques: ["Filtros de pesquisa", "Ficha de imóvel", "Pedido de visita"],
    paginas: [
      { slug: "", nome: "Início" },
      { slug: "imoveis", nome: "Imóveis" },
      { slug: "vender", nome: "Vender casa" },
      { slug: "contacto", nome: "Contacto" },
    ],
    cor: "#e7e4dd",
    tinta: "#1d2125",
  },
  {
    slug: "beleza",
    setor: "beleza",
    setorNome: "Beleza",
    marca: "Maison Véu",
    resumo: "Estúdio de beleza com serviços, duração, preços e marcação.",
    destaques: ["Serviços com preços", "Escolha de horário", "Cuidados pós-tratamento"],
    paginas: [
      { slug: "", nome: "Início" },
      { slug: "servicos", nome: "Serviços" },
      { slug: "estudio", nome: "O estúdio" },
      { slug: "marcar", nome: "Marcar" },
    ],
    cor: "#f3e6e1",
    tinta: "#3b2522",
  },
  {
    slug: "automovel",
    setor: "automovel",
    setorNome: "Automóvel",
    marca: "Vértice Automóveis",
    resumo: "Stand de automóveis com stock filtrável e simulador de financiamento.",
    destaques: ["Stock com filtros", "Simulador de prestação", "Test drive"],
    paginas: [
      { slug: "", nome: "Início" },
      { slug: "stock", nome: "Stock" },
      { slug: "financiamento", nome: "Financiamento" },
      { slug: "test-drive", nome: "Test drive" },
    ],
    cor: "#111214",
    tinta: "#f2f2f0",
  },
];

export function projetoPorSlug(slug: string) {
  return PROJETOS.find((p) => p.slug === slug);
}

export function caminhoProjeto(slug: string, pagina = "") {
  return `/projetos/${slug}/${pagina ? pagina + "/" : ""}`;
}
