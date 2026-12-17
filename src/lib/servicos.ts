export type ServicoId = "website" | "landing" | "redesign" | "experiencia";

export interface Servico {
  id: ServicoId;
  nome: string;
  frase: string;
  descricao: string;
  beneficios: string[];
  funcionalidades: string[];
}

export const SERVICOS: Servico[] = [
  {
    id: "website",
    nome: "Criação de websites",
    frase: "Presença digital profissional e personalizada.",
    descricao:
      "Um website completo, desenhado de raiz para o seu negócio: explica o que faz, mostra porque é diferente e leva o visitante a contactar.",
    beneficios: [
      "Transmite confiança logo no primeiro segundo",
      "Gera pedidos de contacto, não só visitas",
      "Fácil de encontrar no Google",
    ],
    funcionalidades: ["Design à medida", "Versão telemóvel cuidada", "SEO técnico", "WhatsApp e formulários", "Google Maps", "Domínio e alojamento"],
  },
  {
    id: "landing",
    nome: "Landing pages",
    frase: "Páginas estratégicas para gerar contactos.",
    descricao:
      "Uma página com um único objetivo: transformar quem chega de um anúncio, campanha ou QR code num contacto ou numa venda.",
    beneficios: [
      "Mensagem clara, sem distrações",
      "Ideal para campanhas e lançamentos",
      "Rápida de criar e de testar",
    ],
    funcionalidades: ["Copy orientado à conversão", "Formulário curto", "Medição de resultados", "Carregamento rápido", "Ligação a anúncios"],
  },
  {
    id: "redesign",
    nome: "Redesign",
    frase: "Modernize o seu website com um novo olhar.",
    descricao:
      "Pegamos no website que já tem e tornamo-lo atual, rápido e coerente com a sua marca — mantendo o que funciona e o que o Google já conhece.",
    beneficios: [
      "Imagem atual e coerente",
      "Mais rápido, sobretudo no telemóvel",
      "Sem perder o posicionamento que já tem",
    ],
    funcionalidades: ["Análise do site atual", "Nova estrutura e design", "Migração de conteúdos", "Redirecionamentos 301", "Melhoria de velocidade"],
  },
  {
    id: "experiencia",
    nome: "Experiências digitais",
    frase: "Interfaces interativas e experiências únicas.",
    descricao:
      "Para marcas que querem ser lembradas: animações, 3D e interações pensadas para contar a sua história e destacar o seu produto.",
    beneficios: [
      "Uma marca que fica na memória",
      "Produto apresentado de forma única",
      "Leve e fluida, mesmo no telemóvel",
    ],
    funcionalidades: ["Animações ao scroll", "3D interativo (WebGL)", "Microinterações", "Storytelling", "Alternativas leves"],
  },
];
