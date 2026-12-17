import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEMOS } from "@/demos";
import { PROJETOS, projetoPorSlug } from "@/lib/projetos";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJETOS.flatMap((p) => p.paginas.filter((pg) => pg.slug).map((pg) => ({ slug: p.slug, pagina: pg.slug })));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]/[pagina]">): Promise<Metadata> {
  const { slug, pagina } = await params;
  const p = projetoPorSlug(slug);
  const pg = p?.paginas.find((x) => x.slug === pagina);
  return p && pg ? { title: `${pg.nome} · ${p.marca} — projeto conceptual` } : {};
}

export default async function PaginaInterna({ params }: PageProps<"/projetos/[slug]/[pagina]">) {
  const { slug, pagina } = await params;
  const Demo = DEMOS[slug];
  const p = projetoPorSlug(slug);
  if (!Demo || !p?.paginas.some((x) => x.slug === pagina)) notFound();
  return <Demo pagina={pagina} />;
}
