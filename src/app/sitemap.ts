import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { listarArtigos } from "@/lib/caderno";

export default function sitemap(): MetadataRoute.Sitemap {
  const artigos = listarArtigos();
  return [
    { url: `${SITE.url}/` },
    { url: `${SITE.url}/caderno`, lastModified: artigos[0]?.data },
    ...artigos.map((a) => ({ url: `${SITE.url}/caderno/${a.slug}`, lastModified: a.data })),
  ];
}
