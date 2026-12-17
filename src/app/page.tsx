import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import Animacoes from "@/components/Animacoes";
import Servicos from "@/components/secoes/Servicos";
import Portfolio from "@/components/secoes/Portfolio";
import Processo from "@/components/secoes/Processo";
import Pesquisa from "@/components/secoes/Pesquisa";
import { Diferenciais, Filosofia, Sobre } from "@/components/secoes/Conteudo";
import Rodape from "@/components/Rodape";
import { EMAIL, SITE_URL } from "@/lib/config";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ALTIVE",
  url: SITE_URL,
  email: EMAIL,
  description: "Estúdio digital: criação de websites, landing pages, redesign e experiências digitais.",
  areaServed: { "@type": "Country", name: "Portugal" },
  knowsLanguage: "pt-PT",
  makesOffer: ["Criação de websites", "Landing pages", "Redesign de websites", "Experiências digitais"].map((n) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: n },
  })),
};

export default function Inicio() {
  return (
    <>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Filosofia />
        <Servicos />
        <Portfolio />
        <Diferenciais />
        <Processo />
        <Sobre />
        <Pesquisa />
      </main>
      <Rodape />
      <Animacoes />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
