import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { PROJETOS, caminhoProjeto } from "@/lib/projetos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    ...PROJETOS.map((p) => ({ url: `${SITE_URL}${caminhoProjeto(p.slug)}`, priority: 0.6 })),
  ];
}
