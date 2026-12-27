import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import type { PromoImage } from "@/lib/content";

// Yat listesinin arasındaki geniş kutu. Yönetim panelinden görsel yüklenmişse görsel, yoksa sitenin kendi tasarımı görünür.
// Görsel ölçüleri (yüklenecek dosya, 2 kat çözünürlük): telefon 700 × 360 px, bilgisayar 2432 × 360 px.
// Sitede telefonda 350 × 180, bilgisayarda 1216 × 180 piksellik alana oturur; aradaki ekranlarda oranı korunarak küçülür.
export const PROMO_SIZES = { mobile: { w: 700, h: 360 }, desktop: { w: 2432, h: 360 } };

const WA_IC = "M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.5z";
const TAG_IC = "M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9zM7.5 7.5h.01";

export function ListPromo({ kind, lang, whatsapp, offerCount, offerHref, image }: { kind: "wa" | "offer"; lang: Lang; whatsapp: string; offerCount: number; offerHref: string; image?: PromoImage }) {
  const ru = lang === "ru", en = lang !== "tr";
  const waMsg = ru ? "Здравствуйте, помогите подобрать яхту. Даты и количество гостей: " : en ? "Hello, could you find a suitable yacht for us? Dates and group size: " : "Merhaba, bize uygun bir yat bulur musunuz? Tarih ve kişi sayısı: ";
  const link = kind === "wa" ? (whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(waMsg)}` : href(lang, "/iletisim")) : offerHref;
  const external = link.startsWith("http");
  const T = kind === "wa"
    ? {
        eb: ru ? "Персональный подбор" : en ? "Personal help" : "Ücretsiz yat danışmanlığı",
        h: ru ? "Подберём яхту для вас" : en ? "Let us find the right yacht for you" : "Size uygun yatı biz bulalım",
        p: ru ? "Напишите даты и количество гостей — пришлём подходящие яхты в WhatsApp." : en ? "Send your dates and group size and we'll send matching yachts on WhatsApp." : "Tarihinizi ve kişi sayınızı yazın, uygun yatları WhatsApp'tan gönderelim.",
        btn: whatsapp ? (ru ? "Написать в WhatsApp" : en ? "Message on WhatsApp" : "WhatsApp'tan yazın") : (ru ? "Написать нам" : en ? "Contact us" : "Bize yazın"),
      }
    : {
        eb: ru ? "Скидки" : en ? "Special offers" : "Kampanyalar",
        h: ru ? `Скидки на ${offerCount} яхт` : en ? `${offerCount} yachts on offer` : `${offerCount} yatta indirim var`,
        p: ru ? "Раннее бронирование и специальные цены — пока действуют." : en ? "Early booking and special prices, while they last." : "Erken rezervasyon ve kampanyalı fiyatlar, süreleri dolmadan.",
        btn: ru ? "Смотреть яхты со скидкой" : en ? "See yachts on offer" : "İndirimli yatları gör",
      };
  const label = `${T.h}. ${T.btn}`;

  const designed = (cls: string) => (
    <div className={cls}>
    <div className={`relative overflow-hidden rounded-3xl p-6 sm:flex sm:min-h-[180px] sm:items-center sm:justify-between sm:gap-6 sm:px-8 ${kind === "wa" ? "text-white" : "text-navy"}`}
      style={{ background: kind === "wa" ? "linear-gradient(120deg, #06264b 0%, #0b4a6e 65%, #0d6a86 100%)" : "linear-gradient(120deg, #fff1ee 0%, #ffe3dd 100%)" }}>
      <svg className={`pointer-events-none absolute -right-6 -top-8 h-48 w-48 ${kind === "wa" ? "text-white/[0.06]" : "text-[#e8453c]/[0.08]"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden><path d={kind === "wa" ? WA_IC : TAG_IC} /></svg>
      <div className="relative flex items-start gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${kind === "wa" ? "bg-[#25D366] text-white" : "bg-[#e8453c] text-white"}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={kind === "wa" ? WA_IC : TAG_IC} /></svg>
        </span>
        <div>
          <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.2em] ${kind === "wa" ? "text-turquoise" : "text-[#c0332b]"}`}>{T.eb}</p>
          <p className="font-display mt-1 text-xl font-semibold leading-tight lg:text-2xl">{T.h}</p>
          <p className={`mt-1.5 max-w-xl text-sm leading-relaxed ${kind === "wa" ? "text-white/70" : "text-navy/65"}`}>{T.p}</p>
        </div>
      </div>
      <span className={`relative mt-4 inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition sm:mt-0 ${kind === "wa" ? "bg-[#25D366] text-white group-hover:brightness-95" : "bg-navy text-white group-hover:bg-navy-soft"}`}>
        {T.btn}<span aria-hidden>→</span>
      </span>
    </div>
    </div>
  );

  const pic = (src: string, cls: string, aspect: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={label} loading="lazy" className={`${cls} ${aspect} w-full rounded-3xl object-cover`} />
  );

  const inner = (
    <>
      {image?.mobile ? pic(image.mobile, "block sm:hidden", "aspect-[350/180]") : designed("sm:hidden")}
      {image?.desktop ? pic(image.desktop, "hidden sm:block", "aspect-[1216/180]") : designed("hidden sm:block")}
    </>
  );
  const cls = "group block sm:col-span-2 lg:col-span-3";
  return external
    ? <a href={link} target="_blank" rel="noopener" className={cls} aria-label={label}>{inner}</a>
    : <Link href={link} className={cls} aria-label={label}>{inner}</Link>;
}
