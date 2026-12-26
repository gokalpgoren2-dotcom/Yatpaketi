import type { MetadataRoute } from "next";
import { getBoats, getDestinations } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yatpaketi.com";

export const revalidate = 3600;

// Ana sayfalar, yayındaki yat sayfaları ve liman sayfaları; her biri Türkçe, İngilizce ve Rusça adresleriyle.
const PAGES = ["/", "/tekneler", "/limanlar", "/hizmetlerimiz", "/rehber", "/sss", "/kiralama-sureci", "/hakkimizda", "/iletisim"];

function entry(path: string, priority: number, lastModified = new Date()): MetadataRoute.Sitemap[number] {
  const en = path === "/" ? "/en" : `/en${path}`;
  const ru = path === "/" ? "/ru" : `/ru${path}`;
  return {
    url: base + (path === "/" ? "" : path),
    lastModified,
    priority,
    alternates: { languages: { tr: base + (path === "/" ? "" : path), en: base + en, ru: base + ru } },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ boats, sample }, ports] = await Promise.all([getBoats("tr"), getDestinations("tr")]);
  const list = PAGES.map((p) => entry(p, p === "/" ? 1 : 0.7));
  if (!sample) for (const b of boats) list.push(entry(`/tekneler/${b.slug}`, 0.8, b.addedAt ? new Date(b.addedAt) : new Date()));
  for (const d of ports) list.push(entry(`/limanlar/${d.slug}`, 0.8));
  return list;
}
