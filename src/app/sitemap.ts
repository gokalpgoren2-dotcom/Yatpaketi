import type { MetadataRoute } from "next";
import { getBoats, getCategories, getDestinations } from "@/lib/content";
import { boatsFor } from "@/lib/data";
import { getPosts, type PostKind } from "@/lib/posts";
import { postHref } from "@/components/PostCard";
import { LANDING_SLUGS, landingLangs } from "@/lib/landings";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yatpaketi.com").replace(/\/$/, "");

export const revalidate = 3600;

// Google'a açık sayfalar; çok dilli olanlar Türkçe, İngilizce ve Rusça adresleriyle birlikte.
const PAGES = [
  "/", "/tekneler", "/limanlar", "/hizmetlerimiz", "/rehber", "/sss", "/kiralama-sureci", "/hakkimizda", "/iletisim",
  "/rotalar", "/destinasyonlar", "/yat-ve-yatcilik-kulturu",
];
// İngilizce ve Rusça sürümü de olan yazı türleri
const MULTI: PostKind[] = ["guide", "destination", "route"];

const u = (path: string) => base + (path === "/" ? "" : path);

// langs: hangi dillerde sürümü var (Türkçe her zaman var)
function entry(path: string, priority: number, lastModified = new Date(), langs: ("en" | "ru")[] = ["en", "ru"]): MetadataRoute.Sitemap[number] {
  const other = (l: string) => base + (path === "/" ? `/${l}` : `/${l}${path}`);
  const languages: Record<string, string> = { tr: u(path) };
  for (const l of langs) languages[l] = other(l);
  return {
    url: u(path),
    lastModified,
    priority,
    ...(langs.length ? { alternates: { languages: { ...languages, "x-default": u(path) } } } : {}),
  };
}

const date = (s: string | null | undefined) => (s ? new Date(s) : new Date());

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ boats, sample }, ports, cats, posts, blogs] = await Promise.all([
    getBoats("tr"),
    getDestinations("tr"),
    getCategories("tr"),
    getPosts(MULTI, undefined, "tr").catch(() => []),
    getPosts(["blog", "page"], undefined, "tr").catch(() => []),
  ]);
  // Yazıların İngilizce/Rusça sürümü yalnızca çevirisi girilmişse var
  const [enPosts, ruPosts] = await Promise.all([getPosts(MULTI, undefined, "en").catch(() => []), getPosts(MULTI, undefined, "ru").catch(() => [])]);
  const has = (l: { kind: string; slug: string }[], p: { kind: string; slug: string }) => l.some((x) => x.kind === p.kind && x.slug === p.slug);
  const list = PAGES.map((p) => entry(p, p === "/" ? 1 : 0.7));
  // Yalnızca Türkçe olan tanıtım sayfaları
  for (const p of ["/mavi-tur", "/yat-kiralama-fiyatlari"]) list.push(entry(p, 0.8, new Date(), []));
  // Arama kelimesi sayfaları (src/lib/landings.ts), İngilizce/Rusça sürümleriyle
  for (const s of LANDING_SLUGS) list.push(entry(`/${s}`, 0.8, new Date(), [...landingLangs(s)]));
  if (!sample) {
    for (const b of boats) list.push(entry(`/tekneler/${b.slug}`, 0.8, b.addedAt ? new Date(b.addedAt) : new Date()));
    // Yalnızca yatı olan liman sayfaları (boş olanlar Google'a kapalı)
    for (const d of ports) if (boatsFor(boats, d.slug).length > 0) list.push(entry(`/limanlar/${d.slug}`, 0.9));
    for (const c of cats) list.push(entry(`/tekne-tipleri/${c.slug}`, 0.8));
  }
  for (const p of posts) {
    const langs = ([["en", enPosts], ["ru", ruPosts]] as const).filter(([, l]) => has(l, p)).map(([k]) => k);
    list.push(entry(postHref(p, "tr"), 0.6, date(p.publishedAt), [...langs]));
  }
  if (blogs.some((p) => p.kind === "blog")) list.push(entry("/blog", 0.5, new Date(), []));
  for (const p of blogs) list.push(entry(postHref(p, "tr"), 0.5, date(p.publishedAt), []));
  // Aynı adres iki kez yazılmasın
  const seen = new Set<string>();
  return list.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
