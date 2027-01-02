import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { getBoats, getCategories, getDestinations } from "@/lib/content";
import { boatsFor, type Boat } from "@/lib/data";
import { dailyFor, minDaily, money, off, SEASONS } from "@/lib/pricing";
import { crumbsLd } from "@/lib/seo";
import { getSelling } from "@/lib/sales";
import { TalepNote } from "@/components/TalepNote";

export const revalidate = 300;

// "tekne kiralama fiyatları", "gulet kiralama fiyatları", "yat kiralama fiyatları" aramaları için.
// Tablodaki tüm sayılar yayındaki yatların aylık fiyatlarından otomatik hesaplanır (Euro fiyatlı yatlar).
export const metadata: Metadata = {
  title: { absolute: "Yat ve Tekne Kiralama Fiyatları 2027 | Gulet, Mavi Tur Fiyatları | Yatpaketi" },
  description:
    "2027 yat ve tekne kiralama fiyatları: gulet kiralama, mavi tur, motoryat, yelkenli ve lüks yat fiyatları yat tipine, limana ve sezona göre. Göcek, Fethiye, Bodrum, Marmaris ve Bozburun için teklif alın.",
  alternates: { canonical: "/yat-kiralama-fiyatlari" },
};

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const eur = (b: Boat) => (b.currency || "EUR") === "EUR";
const from = (list: Boat[]) => {
  const vals = list.map((b) => { const v = minDaily(b); return v == null ? null : off(v, b.offer?.percent); }).filter((v): v is number => v != null);
  return vals.length ? Math.min(...vals) : null;
};
const seasonFrom = (list: Boat[], months: number[]) => {
  const vals = list.flatMap((b) => months.map((m) => dailyFor(b, m)).filter((v): v is number => v != null));
  return vals.length ? Math.min(...vals) : null;
};

const faq = (selling: boolean): [string, string][] => [
  ["Yat kiralama fiyatına neler dahil?", "Bu yata göre değişir. Kaptan ve mürettebat çoğu yatta fiyata dahildir; yakıt, yemek, liman giderleri ve KDV bazı yatlarda dahil, bazılarında ayrıca hesaplanır. Her yatın sayfasında fiyata dahil olanlar ve olmayanlar ayrı ayrı yazar."],
  ["Fiyatlar neden aydan aya değişiyor?", "Sezon Nisan'dan Kasım'a kadar sürer. Nisan, Mayıs, Ekim ve Kasım düşük sezon, Haziran ve Eylül orta sezon, Temmuz ve Ağustos yüksek sezondur. En uygun fiyatlar genellikle düşük sezondadır."],
  ["En az kaç gece kiralanabilir?", "Yatlar çoğunlukla en az 3 gece kiralanır; büyük guletlerde yüksek sezonda bu süre 7 geceye çıkabilir. Her yatın sayfasında en az kiralama süresi yazar."],
  ["Haftalık fiyat günlük fiyatın 7 katı mı?", selling ? "Her zaman değil. Bazı yatlarda haftalık kiralama için ayrı ve daha uygun bir fiyat vardır; bu durumda yatın sayfasında haftalık fiyat da görünür." : "Her zaman değil. Bazı yatlarda haftalık kiralama için ayrı ve daha uygun bir fiyat vardır; teklif isterken gece sayınızı yazarsanız buna göre hesaplanır."],
];

export default async function PricesPage() {
  const [{ boats }, cats, ports, selling] = await Promise.all([getBoats("tr"), getCategories("tr"), getDestinations("tr"), getSelling()]);
  const FAQ = faq(selling);
  // Talep modu: fiyat yok; yat tipi ve liman listesi yat sayılarıyla, "teklif isteyin" ile gösterilir.
  // Yayında yatı olmayan tipler de (ör. yelkenli) listede kalır: "talep üzerine" yazar, iletişime gider.
  const typeList = cats.map((c) => ({ c, n: boats.filter((b) => b.type === c.name).length }));
  const portList = ports.map((d) => ({ d, n: boatsFor(boats, d.slug).length })).filter((x) => x.n > 0);
  const priced = boats.filter((b) => eur(b) && minDaily(b) != null);
  const byType = cats
    .map((c) => ({ c, list: priced.filter((b) => b.type === c.name) }))
    .map(({ c, list }) => ({ c, n: list.length, seasons: SEASONS.map((s) => seasonFrom(list, s.months)) }));
  const byPort = ports
    .map((d) => ({ d, list: boatsFor(priced, d.slug) }))
    .filter((x) => x.list.length > 0)
    .map(({ d, list }) => ({ d, n: list.length, v: from(list) }));
  const m = (v: number | null) => (v == null ? "–" : money(v, "EUR", "tr"));

  return (
    <>
      <JsonLd
        data={[
          crumbsLd([["Ana sayfa", "/"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"]]),
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        ]}
      />
      <Header lang="tr" />
      <main>
        <section className="bg-gradient-to-r from-navy to-[#0b4a66] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
          <div className={wrap}>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-turquoise">Fiyatlar</p>
            <h1 className="font-display mt-4 max-w-3xl text-4xl font-medium leading-tight lg:text-5xl">Yat kiralama fiyatları</h1>
            {selling ? (
              <p className="mt-5 max-w-2xl text-white/80 lg:text-lg">Gulet, motoryat, yelkenli ve lüks yatlarda yat tipine, limana ve sezona göre günlük başlayan fiyatlar. Tablolar yayındaki yatların güncel fiyatlarından hesaplanır.</p>
            ) : (
              <p className="mt-5 max-w-2xl text-white/80 lg:text-lg">Gulet, motoryat, yelkenli ve lüks yatlarda fiyat; yat tipine, limana, sezona, gece ve misafir sayısına göre değişir. Tarihinizi yazın, size özel teklif hazırlayalım.</p>
            )}
          </div>
        </section>
        <div className={`${wrap} py-12`}>
          {!selling && (
            <>
              <TalepNote lang="tr" />
              {typeList.some((x) => x.n > 0) && (
                <section className="mt-10">
                  <h2 className="font-display text-2xl text-navy">Yat tipine ve sezona göre fiyatlar</h2>
                  <p className="mt-2 text-sm text-navy/60">Fiyat için teklif isteyin. Teklif; tarihinize, gece ve misafir sayınıza göre hazırlanır.</p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {typeList.map(({ c, n }) => (
                      <li key={c.slug}>
                        <Link href={n > 0 ? `/tekne-tipleri/${c.slug}` : "/iletisim"} className="block rounded-2xl bg-mist px-5 py-4 ring-1 ring-navy/5 hover:ring-turquoise/60">
                          <span className="font-display text-lg text-navy">{c.name} kiralama</span>
                          <span className="mt-1 block text-sm text-navy/65">{n > 0 ? `${n} yat · fiyat için teklif isteyin` : "Talep üzerine · size uygun yatı bulalım"}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-navy/50">Düşük sezon: Nisan, Mayıs, Ekim, Kasım · Orta sezon: Haziran, Eylül · Yüksek sezon: Temmuz, Ağustos</p>
                </section>
              )}
              {portList.length > 0 && (
                <section className="mt-12">
                  <h2 className="font-display text-2xl text-navy">Limana göre yat kiralama fiyatları</h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {portList.map(({ d, n }) => (
                      <li key={d.slug}>
                        <Link href={`/limanlar/${d.slug}`} className="block rounded-2xl bg-mist px-5 py-4 ring-1 ring-navy/5 hover:ring-turquoise/60">
                          <span className="font-display text-lg text-navy">{d.name} yat kiralama</span>
                          <span className="mt-1 block text-sm text-navy/65">{n} yat · fiyat için teklif isteyin</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
          {selling && byType.some((x) => x.n > 0) && (
            <section>
              <h2 className="font-display text-2xl text-navy">Yat tipine ve sezona göre fiyatlar</h2>
              <p className="mt-2 text-sm text-navy/60">Günlük, başlayan fiyatlar. KDV ve fiyata dahil olanlar yata göre değişir.</p>
              <div className="mt-5 overflow-x-auto rounded-2xl ring-1 ring-navy/10">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead className="bg-mist text-navy/70">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Yat tipi</th>
                      {SEASONS.map((s) => <th key={s.key} className="px-4 py-3 font-semibold">{s.tr}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {byType.map(({ c, n, seasons }) => (
                      <tr key={c.slug} className="border-t border-navy/10">
                        <td className="px-4 py-3"><Link href={n > 0 ? `/tekne-tipleri/${c.slug}` : "/iletisim"} className="font-medium text-navy hover:text-turquoise-dark">{c.name} kiralama</Link><span className="block text-xs text-navy/50">{n > 0 ? `${n} yat` : "talep üzerine"}</span></td>
                        {n > 0 ? seasons.map((v, i) => <td key={i} className="px-4 py-3 text-navy/80">{m(v)}</td>) : <td colSpan={SEASONS.length} className="px-4 py-3 text-navy/60">Fiyat için teklif isteyin</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-navy/50">Düşük sezon: Nisan, Mayıs, Ekim, Kasım · Orta sezon: Haziran, Eylül · Yüksek sezon: Temmuz, Ağustos</p>
            </section>
          )}
          {selling && byPort.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl text-navy">Limana göre yat kiralama fiyatları</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {byPort.map(({ d, n, v }) => (
                  <li key={d.slug}>
                    <Link href={`/limanlar/${d.slug}`} className="block rounded-2xl bg-mist px-5 py-4 ring-1 ring-navy/5 hover:ring-turquoise/60">
                      <span className="font-display text-lg text-navy">{d.name} yat kiralama</span>
                      <span className="mt-1 block text-sm text-navy/65">{n} yat · günlük {m(v)}'dan başlayan</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl text-navy">Fiyatlar hakkında sık sorulanlar</h2>
            {FAQ.map(([q, a]) => (
              <div key={q} className="mt-6">
                <h3 className="font-semibold text-navy">{q}</h3>
                <p className="mt-2 leading-relaxed text-navy/75">{a}</p>
              </div>
            ))}
            <p className="mt-8 text-navy/75">Kesin fiyat; tarihinize, gece sayısına ve misafir sayınıza göre hesaplanır. <Link href="/tekneler" className="font-medium text-turquoise-dark">Kiralık yatlara</Link> göz atabilir ya da <Link href="/iletisim" className="font-medium text-turquoise-dark">bize yazarak</Link> teklif alabilirsiniz. Mavi turu ilk kez planlıyorsanız <Link href="/mavi-tur" className="font-medium text-turquoise-dark">mavi tur rehberimize</Link> bakabilirsiniz.</p>
          </section>
        </div>
      </main>
      <Footer lang="tr" />
    </>
  );
}
