import Link from "next/link";
import { Logo } from "./Nav";
import { EMAIL, linkWhatsApp } from "@/lib/config";

export default function Rodape() {
  const ano = 2027;
  return (
    <footer className="bg-grafite text-papel">
      <div className="contentor py-24 md:py-32">
        <p className="text-sm text-[#b9b8b3]">Tem um projeto em mente?</p>
        <a
          href="#orcamento"
          className="group mt-4 inline-flex items-center gap-6 text-[clamp(2.4rem,7vw,6.5rem)] font-medium leading-none tracking-[-0.05em]"
        >
          Vamos começar
          <span className="grid size-[0.8em] place-items-center rounded-full bg-papel text-[0.4em] text-grafite transition-transform duration-700 ease-[var(--ease-suave)] group-hover:rotate-[-45deg]" aria-hidden="true">
            →
          </span>
        </a>
        <div className="mt-20 grid gap-10 border-t border-white/10 pt-10 text-sm md:grid-cols-4">
          <div>
            <Logo className="text-papel" />
            <p className="mt-3 max-w-[28ch] text-[#b9b8b3]">Estúdio digital. Websites, landing pages e experiências digitais.</p>
          </div>
          <nav aria-label="Rodapé">
            <ul className="space-y-2 text-[#d6d5d0]">
              <li><Link prefetch={false} href="/#servicos" className="hover:text-papel">Serviços</Link></li>
              <li><Link prefetch={false} href="/#projetos" className="hover:text-papel">Projetos</Link></li>
              <li><Link prefetch={false} href="/#processo" className="hover:text-papel">Processo</Link></li>
              <li><Link prefetch={false} href="/#sobre" className="hover:text-papel">Sobre</Link></li>
            </ul>
          </nav>
          <ul className="space-y-2 text-[#d6d5d0]">
            <li><a href={linkWhatsApp("Olá ALTIVE! Gostava de falar sobre um projeto.")} target="_blank" rel="noopener noreferrer" className="hover:text-papel">WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-papel">{EMAIL}</a></li>
            <li>Margem Sul · Lisboa · Setúbal</li>
          </ul>
          <p className="text-[#b9b8b3] md:text-right">
            © {ano} ALTIVE.
            <br />
            Todos os projetos apresentados são conceptuais.
          </p>
        </div>
      </div>
    </footer>
  );
}
