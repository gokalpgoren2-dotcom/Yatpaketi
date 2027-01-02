import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { BoatCard } from "@/components/BoatCard";
import { JsonLd } from "@/components/JsonLd";
import { getBoats, getDestinations } from "@/lib/content";
import { boatsFor } from "@/lib/data";
import { crumbsLd } from "@/lib/seo";

export const revalidate = 300;

// "mavi tur", "tekne tatili", "deniz tatili", "mavi yolculuk" aramaları için tanıtım sayfası.
// Görünen metinde "yat" yazılır; "tekne" yalnızca Google başlık ve açıklamasında geçer.
export const metadata: Metadata = {
  title: { absolute: "Mavi Tur (Mavitur) ve Mavi Yolculuk | Tekne, Yat ve Gulet Tatili | Yatpaketi" },
  description:
    "Mavi tur nedir, nereden başlar, ne kadar sürer? Göcek, Fethiye, Bodrum, Marmaris ve Bozburun çıkışlı gulet ve yatlarla mavi yolculuk, tekne tatili, yat tatili ve deniz tatili: rotalar ve teklif.",
  alternates: { canonical: "/mavi-tur" },
};

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "Mavi tur nedir?",
    p: [
      "Mavi tur ya da mavi yolculuk, Ege ve Akdeniz kıyılarında bir yatla koy koy dolaşarak yapılan tatildir. Gün içinde berrak koylarda yüzer, öğle ve akşam yemeklerini güvertede yer, geceyi sakin bir koyda ya da küçük bir limanda geçirirsiniz. Yat, her gün başka bir manzaraya uyandığınız yüzen bir otel gibidir.",
      "Klasik mavi tur, kabinli guletlerle yapılır; bu yüzden gulet tatili olarak da bilinir. Motoryat, yelkenli ve katamaranlarla da aynı rotalarda yat tatili yapmak mümkündür. Aramalarda bazen bitişik olarak \"mavitur\" diye de yazılır.",
    ],
  },
  {
    h: "Mavi tur nereden başlar?",
    p: [
      "En sevilen çıkış noktaları Göcek, Fethiye, Bodrum, Marmaris, Bozburun ve Kaş – Kekova'dır. Göcek ve Fethiye korunaklı koylarıyla, Bodrum Gökova Körfezi ve Yunan adalarıyla, Marmaris ve Bozburun Hisarönü Körfezi ve Datça Yarımadası ile öne çıkar.",
    ],
  },
  {
    h: "Mavi tur kaç gün sürer?",
    p: [
      "Mavi tur genellikle bir haftalık planlanır, ancak birkaç gecelik kısa yat tatilleri de yapılabilir. Yatlar çoğunlukla en az 3 gece kiralanır; büyük guletlerde yüksek sezonda bu süre 7 geceye çıkabilir. Kesin süre her yatın sayfasında yazar.",
    ],
  },
  {
    h: "Mavi tur ne zaman yapılır?",
    p: [
      "Sezon Nisan'dan Kasım'a kadar sürer. Nisan, Mayıs, Ekim ve Kasım düşük sezondur; denizin ve havanın daha serin olduğu bu aylarda fiyatlar daha uygundur. Haziran ve Eylül orta sezon, Temmuz ve Ağustos yüksek sezondur.",
    ],
  },
  {
    h: "Hangi yatı seçmeliyim?",
    p: [
      "Kalabalık aile ve arkadaş grupları için geniş güverteli guletler, daha hızlı ve kısa bir deniz tatili için motoryatlar, küçük gruplar ve çiftler için yelkenli ve katamaranlar uygundur. Kişiye özel hizmet ve su oyuncakları isteyenler lüks yatlara bakabilir.",
    ],
  },
];

const LINKS: [string, string][] = [
  ["Göcek yat kiralama", "/limanlar/gocek"],
  ["Fethiye yat kiralama", "/limanlar/fethiye"],
  ["Bodrum yat kiralama", "/limanlar/bodrum"],
  ["Marmaris yat kiralama", "/limanlar/marmaris"],
  ["Bozburun yat tatili", "/limanlar/bozburun"],
  ["Kaş – Kekova yat kiralama", "/limanlar/kas-kekova"],
  ["Gulet kiralama", "/tekne-tipleri/gulet"],
  ["Motoryat kiralama", "/tekne-tipleri/motoryat"],
  ["Klasik mavi tur rotaları", "/rotalar"],
  ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"],
  ["Haftalık yat kiralama", "/haftalik-tekne-kiralama"],
  ["Göcek koyları", "/gocek-koylari"],
  ["Aileyle yat tatili", "/aile-ile-yat-tatili"],
  ["Uygun fiyatlı yat tatili", "/ucuz-tekne-tatili"],
  ["Muğla yat kiralama", "/mugla-tekne-kiralama"],
];

export default async function MaviTurPage() {
  const [{ boats }, ports] = await Promise.all([getBoats("tr"), getDestinations("tr")]);
  const gulets = boats.filter((b) => b.type === "Gulet").slice(0, 6);
  const activePorts = ports.filter((d) => boatsFor(boats, d.slug).length > 0);
  return (
    <>
      <JsonLd data={crumbsLd([["Ana sayfa", "/"], ["Mavi tur", "/mavi-tur"]])} />
      <Header lang="tr" />
      <main>
        <section className="bg-gradient-to-r from-navy to-[#0b4a66] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
          <div className={wrap}>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-turquoise">Yatpaketi Rehberi</p>
            <h1 className="font-display mt-4 max-w-3xl text-4xl font-medium leading-tight lg:text-5xl">Mavi tur ve yat tatili</h1>
            <p className="mt-5 max-w-2xl text-white/80 lg:text-lg">Türkiye kıyılarında gulet ve yatlarla koy koy bir deniz tatili: nereden başlar, ne kadar sürer, hangi yat size uygun.</p>
          </div>
        </section>
        <div className={`${wrap} py-12`}>
          <div className="max-w-3xl">
            {SECTIONS.map((s) => (
              <section key={s.h} className="mt-8 first:mt-0">
                <h2 className="font-display text-2xl text-navy">{s.h}</h2>
                {s.p.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-navy/75">{p}</p>)}
              </section>
            ))}
          </div>
          {activePorts.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl text-navy">Mavi tur çıkış limanları</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {activePorts.map((d) => (
                  <li key={d.slug}><Link href={`/limanlar/${d.slug}`} className="inline-block rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy/80 ring-1 ring-navy/10 hover:text-navy hover:ring-turquoise/60">{d.name} yat kiralama</Link></li>
                ))}
              </ul>
            </section>
          )}
          {gulets.length > 0 && (
            <section className="mt-12">
              <div className="flex items-end justify-between">
                <h2 className="font-display text-2xl text-navy">Mavi tur için guletler</h2>
                <Link href="/tekne-tipleri/gulet" className="text-sm font-medium text-turquoise-dark">Tüm guletler</Link>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{gulets.map((b) => <BoatCard key={b.slug} b={b} lang="tr" />)}</div>
            </section>
          )}
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl text-navy">İlgili sayfalar</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {LINKS.map(([label, to]) => (
                <li key={to}><Link href={to} className="inline-block rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy/80 ring-1 ring-navy/10 hover:text-navy hover:ring-turquoise/60">{label}</Link></li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer lang="tr" />
    </>
  );
}
