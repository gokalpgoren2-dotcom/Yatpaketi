import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { BoatCard } from "@/components/BoatCard";
import { Placeholder } from "@/components/Placeholder";
import { PortArt } from "@/components/PortArt";
import { RichText } from "@/components/RichText";
import { IstanbulSkyline } from "@/components/IstanbulSkyline";
import { boatsFor, type Boat } from "@/lib/data";
import { getBoats, getDestinations } from "@/lib/content";
import { getReviews } from "@/lib/reviews";
import { ReviewSection } from "@/components/Reviews";
import { href, t, type Lang } from "@/lib/i18n";
import { QuickFaq } from "@/components/QuickFaq";
import { SeoText } from "@/components/SeoText";
import { PORT_SEO } from "@/lib/seo-content";
import { dailyFor, minDaily, money, monthName, off, SEASONS } from "@/lib/pricing";

export async function DestinationView({ lang, slug }: { lang: Lang; slug: string }) {
  const L = t(lang);
  const [destinations, { boats, sample }] = await Promise.all([getDestinations(lang), getBoats(lang)]);
  const d = destinations.find((x) => x.slug === slug);
  if (!d) notFound();
  const list = boatsFor(boats, d.slug);
  const reviews = await getReviews({ boatSlugs: list.map((b) => b.slug), limit: 9 });

  // Sayfa başındaki sayılar: hepsi o limandaki yatların verisinden otomatik hesaplanır.
  const ru = lang === "ru", en = lang !== "tr";
  const priced: { b: Boat; v: number }[] = [];
  for (const b of list) { const v = minDaily(b); if (v != null) priced.push({ b, v: off(v, b.offer?.percent) }); }
  const cheapest = priced.sort((a, c) => a.v - c.v)[0];
  // En uygun dönem: yatların sezon ortalaması en düşük günlük fiyatı (Admin'deki aylık fiyatlardan)
  const seasonAvg = SEASONS.map((se) => {
    const vals = list.flatMap((b) => se.months.map((m) => dailyFor(b, m)).filter((v): v is number => v != null));
    return { se, avg: vals.length ? vals.reduce((a, c) => a + c, 0) / vals.length : Infinity };
  }).filter((x) => x.avg !== Infinity).sort((a, c) => a.avg - c.avg);
  // Yalnızca bir sezon gerçekten daha ucuzsa gösterilir (fiyatlar her ay aynıysa gösterilmez)
  const best = seasonAvg.length > 1 && seasonAvg[0].avg < seasonAvg[1].avg ? seasonAvg[0].se : null;
  const seasonName = (k: string) => (k === "low" ? (ru ? "Низкий сезон" : en ? "Low season" : "Düşük sezon") : k === "mid" ? (ru ? "Средний сезон" : en ? "Mid season" : "Orta sezon") : (ru ? "Высокий сезон" : en ? "High season" : "Yüksek sezon"));
  const stats: [string, string, string?][] = [
    [String(list.length), ru ? "яхт в аренду" : en ? "yachts for charter" : "kiralık yat"],
    ...(cheapest ? [[money(cheapest.v, cheapest.b.currency, lang), ru ? "в день, от" : en ? "per day, from" : "günlük, başlayan fiyat"] as [string, string]] : []),
    [`${monthName(4, lang)} – ${monthName(11, lang)}`, ru ? "сезон" : en ? "charter season" : "kiralama sezonu"],
    ...(best ? [[seasonName(best.key), ru ? "самые выгодные цены" : en ? "best prices" : "en uygun fiyatlar", best.months.map((m) => monthName(m, lang)).join(", ")] as [string, string, string]] : []),
  ];

  return (
    <div lang={lang}>
      <Header lang={lang} />
      <main className="pb-14 pt-16 lg:pt-20">
        <section className="relative">
          <PortArt slug={d.slug} className="block h-72 w-full lg:h-[26rem]" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
          <div className={`absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 text-white lg:px-8 ${list.length > 0 ? "pb-14 lg:pb-16" : "pb-8"}`}>
            <h1 className="font-display text-3xl font-medium lg:text-5xl">{L.destHero(d.name)}</h1>
            <p className="mt-2 max-w-2xl text-white/85">{d.blurb}</p>
          </div>
        </section>
        <div className="relative isolate mx-auto max-w-7xl px-5 lg:px-8">
          {/* İstanbul: arka planda soluk Boğaz çizimi */}
          {d.slug === "istanbul" && <IstanbulSkyline className="pointer-events-none absolute inset-x-0 top-2 -z-10 h-auto w-full text-navy opacity-[0.07] lg:top-0" />}
          {list.length > 0 && (
            <dl className="relative z-10 -mt-8 grid grid-cols-2 gap-3 rounded-3xl bg-white p-4 shadow-xl shadow-navy/10 ring-1 ring-navy/5 sm:p-5 lg:grid-cols-4">
              {stats.map(([v, k, sub]) => (
                <div key={k} className="rounded-2xl bg-mist px-4 py-3">
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-navy/50">{k}</dt>
                  <dd className="font-display mt-1 text-xl font-semibold leading-tight text-navy lg:text-2xl">{v}</dd>
                  {sub && <dd className="mt-0.5 text-xs text-navy/55">{sub}</dd>}
                </div>
              ))}
            </dl>
          )}
          {d.intro && <div className="mt-8 max-w-3xl"><RichText text={d.intro} /></div>}
          {sample && <p className="mt-2 text-sm text-navy/50">{L.sampleData}</p>}
          <div className="mt-10 flex items-end justify-between">
            <h2 className="font-display text-2xl text-navy">{L.destBoats(d.name)}</h2>
            <Link href={`${href(lang, "/tekneler")}?destinasyon=${d.slug}`} className="text-sm font-medium text-turquoise-dark">{L.filter}</Link>
          </div>
          {list.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((b) => <BoatCard key={b.slug} b={b} lang={lang} />)}</div>
          ) : (
            <p className="mt-6 rounded-2xl bg-mist p-8 text-navy/70">{L.destNone}</p>
          )}
          {lang === "tr" && list.length > 0 && PORT_SEO[d.slug] && <SeoText block={PORT_SEO[d.slug]} className="mt-14" />}
          {list.length > 0 && <QuickFaq lang={lang} className="mt-14" />}
          <ReviewSection reviews={reviews} lang={lang} showBoat title={lang === "ru" ? `Отзывы гостей: ${d.name}` : lang !== "tr" ? `Guest reviews from ${d.name}` : `${d.name} çıkışlı misafir yorumları`} />
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
