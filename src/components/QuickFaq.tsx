import Link from "next/link";
import { RichText } from "./RichText";
import { getFaqItems } from "@/lib/site-texts";
import { ruText } from "@/lib/ru";
import { href, type Lang } from "@/lib/i18n";
import { yatla } from "@/lib/yat";

// Yat listesi ve liman sayfalarının altında kısa S.S.S. Cevaplar S.S.S sayfasındaki (Yönetim > Sayfa Metinleri ile
// düzenlenen) sorulardan alınır; böylece panelde yapılan değişiklik burada da görünür. Yalnızca en az kiralama süresi
// sorusu burada yazılıdır (bilgi: Yatpaketi, Aralık 2026).
const PICK: RegExp[] = [/yakıt/i, /depozito/i, /iptal/i, /klima/i, /fiyatına neler dahil/i, /evcil/i];

const MIN_Q = {
  tr: ["En az kaç gece kiralayabilirim?", "En az kiralama süresi yata ve sezona göre değişir. Yüksek sezonda (Temmuz–Ağustos) yatların çoğu en az 3 gece kiralanır; büyük guletlerde bu süre 7 gece olabilir. Düşük sezonda genellikle 3 gece, bazı yatlarda 4 gece yeterlidir. Her yatın en az kiralama süresi yat kartında ve yat sayfasında yazar."],
  en: ["What is the minimum number of nights?", "The minimum charter length depends on the yacht and the season. In high season (July–August) most yachts are chartered for at least 3 nights; on large gulets this can be 7 nights. In low season 3 nights is usually enough, and 4 on some yachts. Each yacht's minimum is shown on its card and its page."],
  ru: ["Какой минимальный срок аренды?", "Минимальный срок зависит от яхты и сезона. В высокий сезон (июль–август) большинство яхт сдаётся минимум на 3 ночи, на больших гулетах — на 7 ночей. В низкий сезон обычно достаточно 3 ночей, на некоторых яхтах — 4. Минимальный срок каждой яхты указан на её карточке и странице."],
};

export async function QuickFaq({ lang, className = "" }: { lang: Lang; className?: string }) {
  const all = await getFaqItems();
  const ru = lang === "ru", en = lang !== "tr";
  const picked = PICK.map((re) => all.find((f) => re.test(f.qTr))).filter((f): f is NonNullable<typeof f> => Boolean(f && (en ? f.qEn : f.qTr).trim()));
  const seen = new Set<string>();
  const items: [string, string][] = [
    MIN_Q[ru ? "ru" : en ? "en" : "tr"] as [string, string],
    ...picked.filter((f) => (seen.has(f.qTr) ? false : (seen.add(f.qTr), true))).map((f): [string, string] =>
      ru ? [ruText(f.qEn), ruText(f.aEn).replace(/\]\(\/en\//g, "](/ru/")] : en ? [f.qEn, f.aEn] : [yatla(f.qTr), yatla(f.aTr)]),
  ];
  return (
    <section className={className} aria-labelledby="hizli-sss">
      <div className="flex items-end justify-between gap-4">
        <h2 id="hizli-sss" className="font-display text-2xl font-semibold text-navy">{ru ? "Частые вопросы" : en ? "Frequently asked questions" : "Sık sorulan sorular"}</h2>
        <Link href={href(lang, "/sss")} className="shrink-0 text-sm font-semibold text-turquoise-dark">{ru ? "Все вопросы" : en ? "All questions" : "Tüm sorular"} →</Link>
      </div>
      <div className="mt-5 divide-y divide-navy/10 rounded-3xl bg-white ring-1 ring-navy/10">
        {items.map(([q, a]) => (
          <details key={q} className="group px-5 sm:px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[0.95rem] font-semibold text-navy [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist text-navy/60 transition group-open:rotate-45">+</span>
            </summary>
            <div className="pb-5 text-sm leading-relaxed text-navy/70"><RichText text={a} /></div>
          </details>
        ))}
      </div>
    </section>
  );
}
