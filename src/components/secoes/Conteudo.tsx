/* Secções estáticas da homepage (server components). */

export function Filosofia() {
  return (
    <section id="filosofia" className="bg-papel pb-10 pt-28 md:pt-36" aria-labelledby="t-filosofia">
      <div className="contentor grid gap-10 md:grid-cols-12">
        <h2 id="t-filosofia" className="text-sm text-pedra md:col-span-3" data-sobe>
          A nossa filosofia
        </h2>
        <p
          className="text-[clamp(1.7rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.035em] md:col-span-9"
          data-palavras
        >
          Um website é, muitas vezes, o primeiro encontro entre o seu negócio e um novo cliente. Desenhamos cada
          detalhe para que esse encontro inspire confiança e termine numa conversa.
        </p>
      </div>
      <div className="contentor mt-20 md:mt-28">
        <div className="grid gap-px overflow-hidden rounded-[24px] border border-linha bg-linha md:grid-cols-3">
        {[
          ["Clareza", "Em poucos segundos, o visitante percebe o que faz, para quem e como o pode contactar."],
          ["Intenção", "Cada secção, animação e botão existe por uma razão: levar o visitante ao passo seguinte."],
          ["Desempenho", "Rápido no telemóvel, acessível e preparado para o Google desde o primeiro dia."],
        ].map(([t, d]) => (
          <div key={t} className="bg-papel p-8 md:p-10" data-sobe>
            <h3 className="text-xl font-medium tracking-[-0.02em]">{t}</h3>
            <p className="mt-3 leading-relaxed text-pedra">{d}</p>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}

const DIFERENCIAIS = [
  ["Feito à medida", "Nada de templates. Cada website parte do seu negócio, do seu público e dos seus objetivos."],
  ["Pensado para o telemóvel", "Desenhamos primeiro para o ecrã pequeno — é aí que a maioria dos seus clientes o vai ver."],
  ["Orientado a contactos", "WhatsApp, formulários e chamadas para ação colocados onde fazem a diferença."],
  ["Preço fechado", "Sabe exatamente o que vai receber, quanto custa e quando fica pronto, antes de começar."],
  ["SEO técnico incluído", "Estrutura, velocidade e metadados preparados para o Google encontrar o seu negócio."],
  ["Fala com quem faz", "Sem intermediários: acompanha o projeto diretamente com quem o desenha e desenvolve."],
];

export function Diferenciais() {
  return (
    <section className="bg-grafite py-28 text-papel md:py-40" aria-labelledby="t-dif">
      <div className="contentor">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="t-dif" className="titulo-lg md:col-span-7" data-revela>
            Porque escolher a ALTIVE.
          </h2>
          <p className="self-end leading-relaxed text-[#b9b8b3] md:col-span-4 md:col-start-9" data-sobe>
            Um estúdio pequeno, de propósito: menos projetos ao mesmo tempo, mais atenção a cada detalhe.
          </p>
        </div>
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[24px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3 md:mt-24">
          {DIFERENCIAIS.map(([t, d]) => (
            <li key={t} className="group relative bg-grafite p-8 transition-colors duration-500 hover:bg-grafite-2 md:p-10" data-sobe>
              <span className="mb-10 block size-2 rounded-full bg-papel transition-transform duration-500 group-hover:scale-[2.2]" aria-hidden="true" />
              <h3 className="text-xl font-medium tracking-[-0.02em]">{t}</h3>
              <p className="mt-3 leading-relaxed text-[#b9b8b3]">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Sobre() {
  return (
    <section id="sobre" className="bg-papel py-28 md:py-40" aria-labelledby="t-sobre">
      <div className="contentor grid items-start gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="t-sobre" className="text-sm text-pedra" data-sobe>Sobre a ALTIVE</h2>
          <p className="titulo-md mt-6" data-revela>
            Um estúdio digital independente, criado em Portugal para dar às empresas uma presença online à altura do
            que fazem.
          </p>
        </div>
        <div className="space-y-5 text-[1.05rem] leading-relaxed text-pedra md:col-span-5 md:col-start-8" data-sobe>
          <p>
            A ALTIVE nasce da vontade de juntar design de qualidade internacional a um atendimento próximo e simples.
            Trabalhamos com negócios que sabem que o seu website é, hoje, a sua montra principal.
          </p>
          <p>
            Fundada por José Haroldo, a ALTIVE está sediada na margem sul de Lisboa e trabalha com empresas de todo o
            país — à distância ou presencialmente na zona de Lisboa e Setúbal.
          </p>
          <p className="text-grafite">
            Os projetos que mostramos nesta página são conceptuais: foram criados pela ALTIVE para demonstrar o que é
            possível fazer em cada setor.
          </p>
        </div>
      </div>
    </section>
  );
}
