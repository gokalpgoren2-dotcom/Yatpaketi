import Link from "next/link";
import type { SeoBlock } from "@/lib/seo-content";
import { getSelling } from "@/lib/sales";

// Talep modunda "fiyatlar sayfada görünür" diyen cümleler doğru olsun diye değiştirilir (satış modunda olduğu gibi kalır).
const TALEP: [string, string][] = [
  ["Fiyatlar günlük olarak verilir; ", "Fiyat sezona göre değişir; "],
  ["Fiyatlar sezona göre günlük olarak hesaplanır.", "Fiyat sezona göre değişir; tarihinizi yazarak teklif isteyebilirsiniz."],
  ["Fiyatlar her yatın sayfasında aylara göre görünür.", "Fiyat için her yatın sayfasından teklif isteyebilirsiniz."],
  [", her yatın sayfasında aylara göre günlük fiyatı görebilirsiniz.", " ve beğendiğiniz yat için teklif isteyebilirsiniz."],
  ["Kaptanlı seçenekler ve fiyatlar her yatın sayfasında yazar.", "Kaptanlı seçenekler her yatın sayfasında yazar; fiyat için teklif isteyebilirsiniz."],
];
const talepify = (p: string) => TALEP.reduce((acc, [a, b]) => acc.replace(a, b), p);

// Sayfa altındaki kısa tanıtım metni ve ilgili sayfalara bağlantılar (arama motorları ve ziyaretçiler için).
export async function SeoText({ block, className = "" }: { block: SeoBlock; className?: string }) {
  const selling = await getSelling();
  return (
    <section className={`max-w-3xl ${className}`}>
      <h2 className="font-display text-2xl text-navy">{block.title}</h2>
      {block.paras.map((p, i) => (
        <p key={i} className="mt-3 leading-relaxed text-navy/75">{selling ? p : talepify(p)}</p>
      ))}
      {block.links.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {block.links.map(([label, to]) => (
            <li key={to}>
              <Link href={to} className="inline-block rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy/80 ring-1 ring-navy/10 hover:text-navy hover:ring-turquoise/60">{label}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
