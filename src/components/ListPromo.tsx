import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";

// Yat listesinin arasındaki tanıtım kartları. Her 5 yattan sonra bir yat kartı boyutunda çıkar (telefonda, tablette ve
// bilgisayarda aynı sıklık; kart ızgaraya tam oturur). Dört farklı kart sırayla gelir, her biri kendi rengi ve düzeniyle.
// Yönetim > Site İçeriği'nden bir kart için görsel yüklenirse o kartta görsel gösterilir.
// Görsel ölçüsü: 900 × 1200 px (dikey, 3:4). Kart ekranda yaklaşık 390 × 520 piksel; kenarlar biraz kırpılabilir.
export type PromoKind = "wa" | "offer" | "tur360" | "compare";
export const PROMO_SIZE = { w: 900, h: 1200 };

type Props = {
  kind: PromoKind; lang: Lang; whatsapp: string; image?: string | null;
  offer?: { count: number; maxPct: number; thumbs: string[]; href: string };
  tour?: { count: number; cover?: string; href: string };
};

const WA = "M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.5z";
const shell = "group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-3xl shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy/15";
const Arrow = () => <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>;

export function ListPromo({ kind, lang, whatsapp, image, offer, tour }: Props) {
  const ru = lang === "ru", en = lang !== "tr";
  const t = (tr: string, e: string, r: string) => (ru ? r : en ? e : tr);

  // ---- Bağlantı ve erişilebilir ad
  const waMsg = t("Merhaba, bize uygun bir yat bulur musunuz? Tarih ve kişi sayısı: ", "Hello, could you find a suitable yacht for us? Dates and group size: ", "Здравствуйте, помогите подобрать яхту. Даты и количество гостей: ");
  const link =
    kind === "wa" ? (whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(waMsg)}` : href(lang, "/iletisim"))
    : kind === "offer" ? offer?.href ?? href(lang, "/tekneler")
    : kind === "tur360" ? tour?.href ?? href(lang, "/tekneler")
    : href(lang, "/tekne-karsilastir");
  const label =
    kind === "wa" ? t("Size uygun yatı biz bulalım", "Let us find the right yacht for you", "Подберём яхту для вас")
    : kind === "offer" ? t(`${offer?.count ?? 0} yatta indirim`, `${offer?.count ?? 0} yachts on offer`, `Скидки на ${offer?.count ?? 0} яхт`)
    : kind === "tur360" ? t("Yatları 360° gezin", "Tour yachts in 360°", "Яхты в формате 360°")
    : t("Yatları yan yana karşılaştırın", "Compare yachts side by side", "Сравните яхты");
  const external = link.startsWith("http");
  const wrap = (cls: string, style: React.CSSProperties | undefined, children: React.ReactNode) =>
    external
      ? <a href={link} target="_blank" rel="noopener" aria-label={label} className={`${shell} ${cls}`} style={style}>{children}</a>
      : <Link href={link} aria-label={label} className={`${shell} ${cls}`} style={style}>{children}</Link>;

  // Panelden görsel yüklendiyse: yalnızca görsel
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return wrap("bg-mist", undefined, <img src={image} alt={label} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />);
  }

  // ---- 1) Yat danışmanı (WhatsApp): lacivert, adım adım
  if (kind === "wa") {
    const steps = [
      t("Tarihinizi ve kişi sayınızı yazın", "Send your dates and group size", "Напишите даты и число гостей"),
      t("Uygun yatları WhatsApp'tan gönderelim", "We send matching yachts on WhatsApp", "Пришлём подходящие яхты в WhatsApp"),
      t("Talep ücretsizdir, sizi bağlamaz", "Asking is free and doesn't commit you", "Запрос бесплатный и ни к чему не обязывает"),
    ];
    return wrap("p-7 text-white", { background: "linear-gradient(165deg, #05204a 0%, #0b3f66 60%, #0d6a86 100%)" }, (
      <>
        <svg aria-hidden className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 text-white/[0.06]" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          {[30, 50, 70, 90].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
        </svg>
        <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={WA} /></svg>
          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#05204a] bg-turquoise" />
        </span>
        <p className="relative mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-turquoise">{t("Ücretsiz yat danışmanlığı", "Free personal help", "Бесплатный подбор")}</p>
        <p className="font-display relative mt-2 text-[1.7rem] font-semibold leading-[1.1]">{label}</p>
        <ol className="relative mt-6 space-y-3.5">
          {steps.map((s, i) => (
            <li key={s} className="flex items-start gap-3 text-sm text-white/80">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white ring-1 ring-white/20">{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <span className="relative mt-auto flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25 transition group-hover:brightness-95">
          {whatsapp ? t("WhatsApp'tan yazın", "Message us on WhatsApp", "Написать в WhatsApp") : t("Bize yazın", "Contact us", "Написать нам")} <Arrow />
        </span>
      </>
    ));
  }

  // ---- 2) İndirimli yatlar: sıcak açık renk, büyük yüzde, yat küçük resimleri
  if (kind === "offer" && offer) {
    return wrap("p-7 text-navy ring-1 ring-[#e8453c]/10", { background: "linear-gradient(170deg, #fff6f3 0%, #ffe4dc 100%)" }, (
      <>
        <svg aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-[#e8453c]/[0.07]" viewBox="0 0 24 24" fill="currentColor"><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9zM7.5 8.5a1 1 0 100-2 1 1 0 000 2z" /></svg>
        <p className="relative text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#c0332b]">{t("Kampanyalı yatlar", "Special offers", "Специальные цены")}</p>
        {offer.maxPct > 0 && (
          <p className="relative mt-4 leading-none">
            <span className="block text-sm font-semibold text-[#c0332b]">{t("En fazla", "Up to", "До")}</span>
            <span className="font-display mt-1 block text-[4.2rem] font-semibold tracking-tight text-[#e8453c]">%{offer.maxPct}</span>
          </p>
        )}
        <p className="font-display relative mt-3 text-2xl font-semibold leading-tight">{label}</p>
        <p className="relative mt-2 text-sm leading-relaxed text-navy/65">{t("Erken rezervasyon ve kampanya fiyatları, süreleri dolmadan.", "Early booking and special prices, while they last.", "Раннее бронирование и спеццены — пока действуют.")}</p>
        {offer.thumbs.length > 0 && (
          <div className="relative mt-6 flex items-center">
            {offer.thumbs.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" aria-hidden loading="lazy" className="h-14 w-14 rounded-full border-[3px] border-[#fff1ec] object-cover shadow" style={{ marginLeft: i ? -14 : 0 }} />
            ))}
            {offer.count > offer.thumbs.length && <span className="-ml-3.5 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-[#fff1ec] bg-white text-xs font-bold text-[#c0332b] shadow">+{offer.count - offer.thumbs.length}</span>}
          </div>
        )}
        <span className="relative mt-auto flex items-center justify-center gap-2 rounded-2xl bg-navy px-5 py-3.5 text-sm font-semibold text-white transition group-hover:bg-navy-soft">
          {t("İndirimli yatları gör", "See yachts on offer", "Смотреть яхты со скидкой")} <Arrow />
        </span>
      </>
    ));
  }

  // ---- 3) 360° tur: yatın kendi görüntüsü üzerinde koyu katman
  if (kind === "tur360" && tour) {
    return wrap("text-white", { background: "#0e2a47" }, (
      <>
        {tour.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={tour.cover} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06182e] via-[#06182e]/70 to-[#06182e]/10" />
        <div className="relative flex h-full flex-1 flex-col p-7">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur ring-1 ring-white/25">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M3 12a9 4 0 1 0 18 0 9 4 0 1 0-18 0" /><path d="M12 3v18" /></svg>
            360°
          </span>
          <div className="mt-auto">
            <p className="font-display text-[1.7rem] font-semibold leading-[1.1]">{label}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{t(`${tour.count} yatta güverteyi ve kabinleri ekrandan inceleyin.`, `Explore the decks and cabins of ${tour.count} yachts on screen.`, `Осмотрите палубы и каюты ${tour.count} яхт прямо на экране.`)}</p>
            <span className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-navy transition group-hover:bg-turquoise">
              {t("360° turlu yatlar", "Yachts with a 360° tour", "Яхты с туром 360°")} <Arrow />
            </span>
          </div>
        </div>
      </>
    ));
  }

  // ---- 4) Karşılaştırma: açık zemin, iki yat yan yana
  return wrap("bg-white p-7 text-navy ring-1 ring-navy/10", undefined, (
    <>
      <div className="relative flex items-center justify-center gap-3 rounded-2xl bg-mist px-4 py-6">
        {[0, 1].map((i) => (
          <span key={i} className="flex h-16 w-20 items-center justify-center rounded-xl bg-white text-turquoise-dark shadow-sm ring-1 ring-navy/5">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v11l6-1-6-10zM11 6v8H6l5-8zM3 17c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0" /></svg>
          </span>
        )).reduce<React.ReactNode[]>((acc, el, i) => (i ? [...acc, <span key="vs" className="font-display text-sm font-semibold text-navy/40">VS</span>, el] : [el]), [])}
      </div>
      <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-turquoise-dark">{t("Kararsız mı kaldınız?", "Can't decide?", "Не можете выбрать?")}</p>
      <p className="font-display mt-2 text-2xl font-semibold leading-tight">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-navy/65">{t("Boy, kabin, fiyat ve donanımı tek bakışta görün.", "See length, cabins, price and equipment at a glance.", "Длина, каюты, цена и оснащение — на одном экране.")}</p>
      <span className="mt-auto flex items-center justify-center gap-2 rounded-2xl border-2 border-navy px-5 py-3 text-sm font-semibold text-navy transition group-hover:bg-navy group-hover:text-white">
        {t("Yatları karşılaştır", "Compare yachts", "Сравнить яхты")} <Arrow />
      </span>
    </>
  ));
}
