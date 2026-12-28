import type { Lang } from "@/lib/i18n";

// Talep modunda gösterilen kısa ve dürüst not (Yönetim > Ayarlar > Fiyat ve rezervasyon).
export const talepText = (lang: Lang) =>
  lang === "ru"
    ? "Онлайн-бронирование скоро откроется. Сейчас вы можете запросить предложение и информацию."
    : lang !== "tr"
    ? "Online reservations will open soon. For now, you can request a quote and information."
    : "Rezervasyonlar yakında açılacaktır, şu an teklif ve bilgi alabilirsiniz.";

export function TalepNote({ lang, className = "" }: { lang: Lang; className?: string }) {
  return (
    <p role="note" className={`flex items-start gap-2.5 rounded-2xl bg-mist px-4 py-3 text-sm leading-relaxed text-navy/75 ring-1 ring-navy/5 ${className}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-0.5 shrink-0 text-turquoise-dark"><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M11 12h1v4h1" /></svg>
      <span>{talepText(lang)}</span>
    </p>
  );
}

// Talep modundaki düğme ve başlık yazıları (satış modunda i18n'deki rezervasyon yazıları kullanılır).
export const talepWords = (lang: Lang) =>
  lang === "ru"
    ? { title: "Запросить предложение", submit: "Запросить предложение", wa: "Запросить предложение в WhatsApp", greeting: (b: string) => `Здравствуйте, я хотел(а) бы получить предложение по яхте ${b}.`, price: "Цена по запросу", jump: "Запросить ↓" }
    : lang !== "tr"
    ? { title: "Request a quote", submit: "Request a Quote", wa: "Request a quote via WhatsApp", greeting: (b: string) => `Hello, I would like to get a quote for ${b}.`, price: "Request a quote", jump: "Get a quote ↓" }
    : { title: "Teklif isteyin", submit: "Teklif İste", wa: "WhatsApp ile teklif iste", greeting: (b: string) => `Merhaba, ${b} yatı için teklif almak istiyorum.`, price: "Fiyat için teklif isteyin", jump: "Teklif iste ↓" };
