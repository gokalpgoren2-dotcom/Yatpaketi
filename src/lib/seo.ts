// Arama motorları için ortak bilgiler ve yapılandırılmış veri (JSON-LD) üreticileri.
import type { Boat } from "./data";
import type { Contact } from "./content";
import { minDaily, off } from "./pricing";
import { href, type Lang } from "./i18n";

export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yatpaketi.com").replace(/\/$/, "");
export const abs = (path: string) => (path.startsWith("http") ? path : SITE + (path === "/" ? "" : path));

const NAME = "Yatpaketi";
const ORG_ID = `${SITE}/#org`;

// Şirket ve web sitesi: ana sayfada bir kez verilir, diğer sayfalar @id ile buna bağlanır.
export function orgLd(c: Contact, lang: Lang = "tr") {
  const desc: Record<Lang, string> = {
    tr: "Göcek, Fethiye, Bodrum, Marmaris ve Bozburun çıkışlı gulet, motoryat, katamaran ve yelkenli kiralama.",
    en: "Gulet, motor yacht, catamaran and sailing yacht charter from Göcek, Fethiye, Bodrum, Marmaris and Bozburun.",
    ru: "Аренда гулетов, моторных яхт, катамаранов и парусных яхт из Гёджека, Фетхие, Бодрума, Мармариса и Бозбуруна.",
  };
  const sameAs = [c.instagram].filter((u) => u && /^https?:\/\//.test(u));
  return [
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "@id": ORG_ID,
      name: NAME,
      url: abs(href(lang, "/")),
      logo: abs("/logo.png"),
      image: abs("/logo.png"),
      description: desc[lang],
      ...(c.phone ? { telephone: c.phone } : {}),
      ...(c.email ? { email: c.email } : {}),
      address: { "@type": "PostalAddress", addressLocality: "Fethiye", addressRegion: "Muğla", addressCountry: "TR" },
      areaServed: ["Göcek", "Fethiye", "Bodrum", "Marmaris", "Bozburun", "Datça", "Kaş", "Kekova"].map((n) => ({ "@type": "Place", name: n })),
      ...(sameAs.length ? { sameAs } : {}),
    },
    { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE}/#site`, name: NAME, url: SITE, inLanguage: ["tr", "en", "ru"], publisher: { "@id": ORG_ID } },
  ];
}

// Sayfanın üstündeki yol: Ana sayfa > Limanlar > Göcek gibi.
export function crumbsLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

const HOME: Record<Lang, string> = { tr: "Ana sayfa", en: "Home", ru: "Главная" };
const BOATS: Record<Lang, string> = { tr: "Kiralık Yatlar", en: "Yachts for charter", ru: "Яхты в аренду" };
const PORTS: Record<Lang, string> = { tr: "Limanlar", en: "Ports", ru: "Порты" };

export const portCrumbs = (lang: Lang, name: string, slug: string) =>
  crumbsLd([[HOME[lang], href(lang, "/")], [PORTS[lang], href(lang, "/limanlar")], [name, href(lang, `/limanlar/${slug}`)]]);

// Yat sayfası: ürün + en düşük günlük fiyat. Yorum ortalaması yalnızca gerçek onaylı yorum varsa eklenir.
export function boatLd(b: Boat, lang: Lang) {
  const url = abs(href(lang, `/tekneler/${b.slug}`));
  const base = minDaily(b);
  const price = base != null ? off(base, b.offer?.percent) : null;
  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: b.name,
    url,
    ...(b.images?.length ? { image: b.images.slice(0, 6) } : b.image ? { image: [b.image] } : {}),
    description: (b.description || "").replace(/\s+/g, " ").trim().slice(0, 500) || undefined,
    category: b.type || undefined,
    ...(b.brand ? { brand: { "@type": "Brand", name: b.brand } } : {}),
    ...(price != null
      ? {
          offers: {
            "@type": "Offer",
            url,
            price,
            priceCurrency: b.currency || "EUR",
            availability: "https://schema.org/InStock",
            seller: { "@id": ORG_ID },
            priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: b.currency || "EUR", unitText: lang === "tr" ? "gün" : lang === "ru" ? "день" : "day" },
          },
        }
      : {}),
    ...(b.rating && b.rating.count > 0 ? { aggregateRating: { "@type": "AggregateRating", ratingValue: b.rating.avg, reviewCount: b.rating.count } } : {}),
  };
  const crumbs = crumbsLd([[HOME[lang], href(lang, "/")], [BOATS[lang], href(lang, "/tekneler")], [b.name, href(lang, `/tekneler/${b.slug}`)]]);
  return [product, crumbs];
}

// Meta açıklaması için kısa fiyat ifadesi ("1.250 €'dan başlayan" gibi). Fiyat gizliyse boş.
export function priceText(b: Boat, lang: Lang): string {
  const base = minDaily(b);
  if (base == null) return "";
  const v = off(base, b.offer?.percent);
  const sym = b.currency === "TRY" ? "₺" : b.currency === "USD" ? "$" : "€";
  const n = v.toLocaleString(lang === "tr" ? "tr-TR" : lang === "ru" ? "ru-RU" : "en-GB");
  if (lang === "tr") return `Günlük ${n} ${sym}'dan başlayan fiyatlar.`;
  if (lang === "ru") return `От ${n} ${sym} в день.`;
  return `From ${sym}${n} per day.`;
}
