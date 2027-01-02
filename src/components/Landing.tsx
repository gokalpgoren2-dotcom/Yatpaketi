import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Sections";
import { BoatCard } from "./BoatCard";
import { JsonLd } from "./JsonLd";
import { TalepNote } from "./TalepNote";
import { getBoats, getContact } from "@/lib/content";
import { getSelling } from "@/lib/sales";
import { crumbsLd } from "@/lib/seo";
import { landingFor, landingLangs, pickBoats, type Landing } from "@/lib/landings";
import type { Metadata } from "next";
import { href, type Lang } from "@/lib/i18n";

const UI = {
  tr: { home: "Ana sayfa", wa: "WhatsApp'tan sorun", write: "Bize yazın", quote: "Teklif isteyin", all: "Tümünü gör", faq: "Sık sorulanlar", related: "İlgili sayfalar", waText: "Merhaba, yat kiralamak istiyorum. Tarih ve kişi sayısı: " },
  en: { home: "Home", wa: "Ask on WhatsApp", write: "Write to us", quote: "Request a quote", all: "See all", faq: "Frequently asked questions", related: "Related pages", waText: "Hello, I'd like to charter a yacht. Dates and group size: " },
  ru: { home: "Главная", wa: "Спросить в WhatsApp", write: "Написать нам", quote: "Запросить предложение", all: "Смотреть все", faq: "Частые вопросы", related: "Полезные страницы", waText: "Здравствуйте, я хочу арендовать яхту. Даты и количество человек: " },
};

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const chip = "inline-block rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy/80 ring-1 ring-navy/10 hover:text-navy hover:ring-turquoise/60";

// Arama kelimesine göre açılan tanıtım sayfası (src/lib/landings.ts). Yat listesi canlı verilerden süzülür,
// metinler sabittir. Görünen metinde "yat" yazılır; "tekne" yalnızca Google başlık ve açıklamasında geçer.
export async function LandingPage({ L, lang = "tr" }: { L: Landing; lang?: Lang }) {
  const U = UI[lang];
  const h = (p: string) => href(lang, p);
  const [{ boats, sample }, contact, selling] = await Promise.all([getBoats(lang), getContact(), getSelling()]);
  const list = L.boats && !sample ? pickBoats(boats, L.boats) : [];
  const wa = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(L.waText ?? U.waText)}`
    : "";
  const ld: object[] = [crumbsLd([[U.home, h("/")], ...(L.crumb ? [[L.crumb[0], h(L.crumb[1])] as [string, string]] : []), [L.h1, h(`/${L.slug}`)]])];
  if (L.faq?.length) {
    ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: L.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  }
  return (
    <>
      <JsonLd data={ld} />
      <Header lang={lang} />
      <main>
        <section className="bg-gradient-to-r from-navy to-[#0b4a66] pb-12 pt-28 text-white lg:pb-16 lg:pt-36">
          <div className={wrap}>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-turquoise">{L.eyebrow}</p>
            <h1 className="font-display mt-4 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">{L.h1}</h1>
            <p className="mt-4 max-w-2xl text-white/80 lg:mt-5 lg:text-lg">{L.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:brightness-105">
                  {U.wa}
                </a>
              )}
              <Link href={h("/iletisim")} className="inline-flex items-center rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/20">
                {selling ? U.write : U.quote}
              </Link>
            </div>
          </div>
        </section>
        <div className={`${wrap} py-10 lg:py-12`}>
          {!selling && <TalepNote lang={lang} className="max-w-3xl" />}
          <div className="mt-8 max-w-3xl first:mt-0">
            {L.sections.map((s) => (
              <section key={s.h} className="mt-8 first:mt-0">
                <h2 className="font-display text-2xl text-navy">{s.h}</h2>
                {s.p?.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-navy/75">{p}</p>)}
                {s.items && (
                  <ul className="mt-4 space-y-3">
                    {s.items.map(([name, text]) => (
                      <li key={name} className="rounded-2xl bg-mist px-5 py-4 ring-1 ring-navy/5">
                        <span className="font-semibold text-navy">{name}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-navy/70">{text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          {L.boats && list.length > 0 && (
            <section className="mt-12">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl text-navy">{L.boats.title}</h2>
                {L.boats.all && <Link href={h(L.boats.all)} className="shrink-0 text-sm font-medium text-turquoise-dark">{U.all}</Link>}
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((b) => <BoatCard key={b.slug} b={b} lang={lang} />)}</div>
            </section>
          )}
          {L.faq && L.faq.length > 0 && (
            <section className="mt-12 max-w-3xl">
              <h2 className="font-display text-2xl text-navy">{U.faq}</h2>
              {L.faq.map(([q, a]) => (
                <div key={q} className="mt-5">
                  <h3 className="font-semibold text-navy">{q}</h3>
                  <p className="mt-1.5 leading-relaxed text-navy/75">{a}</p>
                </div>
              ))}
            </section>
          )}
          {L.links.length > 0 && (
            <section className="mt-12 max-w-3xl">
              <h2 className="font-display text-2xl text-navy">{U.related}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {L.links.map(([label, to]) => <li key={to}><Link href={h(to)} className={chip}>{label}</Link></li>)}
              </ul>
            </section>
          )}
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function landingMetadata(slug: string, lang: Lang): Metadata | null {
  const L = landingFor(slug, lang);
  if (!L) return null;
  const langs = landingLangs(slug);
  const languages: Record<string, string> = { tr: `/${slug}` };
  for (const l of langs) languages[l] = `/${l}/${slug}`;
  return {
    title: { absolute: L.title },
    description: L.description,
    alternates: { canonical: href(lang, `/${slug}`), languages: { ...languages, "x-default": `/${slug}` } },
    openGraph: { title: L.title, description: L.description, type: "website" },
  };
}
