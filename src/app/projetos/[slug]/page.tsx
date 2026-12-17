import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEMOS } from "@/demos";
import { PROJETOS, projetoPorSlug } from "@/lib/projetos";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJETOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const p = projetoPorSlug((await params).slug);
  return p ? { title: `${p.marca} — projeto conceptual`, description: p.resumo } : {};
}

export default async function PaginaProjeto({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const Demo = DEMOS[slug];
  if (!Demo) notFound();
  return <Demo pagina="" />;
}
