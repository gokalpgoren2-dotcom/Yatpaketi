// En az kiralama süresi (gece). Yattan yata ve sezona göre değişir; Admin > Yatlar > Fiyat bölümünden girilir.
// Veritabanında ek sütun gerektirmesin diye monthly_prices içinde tutulur: "minh" (yüksek sezon: Temmuz, Ağustos),
// "minl" (diğer aylar). Girilmemişse 3 gece kabul edilir.
import type { Lang } from "./i18n";

export type MinStay = { high: number; low: number };
export const DEFAULT_MIN_NIGHTS = 3;
const HIGH_MONTHS = [7, 8];

const clean = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 1 && n <= 30 ? n : null;
};

export function readMinStay(monthly: Record<string, unknown> | null | undefined): MinStay {
  const m = monthly ?? {};
  return { high: clean(m.minh) ?? DEFAULT_MIN_NIGHTS, low: clean(m.minl) ?? DEFAULT_MIN_NIGHTS };
}

export const minStayOf = (b: { minNights?: MinStay | null }): MinStay => b.minNights ?? { high: DEFAULT_MIN_NIGHTS, low: DEFAULT_MIN_NIGHTS };

// Seçilen tarihlerde geçerli en az gece: konaklamanın bir gecesi bile Temmuz/Ağustos'a düşüyorsa yüksek sezon kuralı.
export function requiredNights(ms: MinStay, start: string, end: string): { need: number; nights: number; high: boolean } | null {
  if (!start || !end || end <= start) return null;
  const d = new Date(start + "T12:00:00Z");
  const last = new Date(end + "T12:00:00Z");
  let nights = 0;
  let high = false;
  while (d < last && nights < 400) {
    if (HIGH_MONTHS.includes(d.getUTCMonth() + 1)) high = true;
    nights++;
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return { need: high ? ms.high : ms.low, nights, high };
}

const nightsWord = (n: number, lang: Lang) => (lang === "ru" ? `${n} ноч.` : lang !== "tr" ? `${n} night${n === 1 ? "" : "s"}` : `${n} gece`);

// Kart rozeti: iki değer aynıysa "En az 3 gece", farklıysa yüksek sezon kuralı öne çıkar.
export function minStayBadge(ms: MinStay, lang: Lang): string {
  if (ms.high === ms.low) return lang === "ru" ? `Мин. ${nightsWord(ms.low, lang)}` : lang !== "tr" ? `Min. ${nightsWord(ms.low, lang)}` : `En az ${nightsWord(ms.low, lang)}`;
  return lang === "ru" ? `Высокий сезон: мин. ${nightsWord(ms.high, lang)}` : lang !== "tr" ? `High season: min. ${nightsWord(ms.high, lang)}` : `Yüksek sezon: en az ${nightsWord(ms.high, lang)}`;
}

// Tarih seçildikten sonra gösterilen kibar uyarı (gönderimi engellemez).
export function minStayWarning(r: { need: number; nights: number; high: boolean }, lang: Lang): string {
  if (lang === "ru") return `${r.high ? "В высокий сезон (июль–август) эта яхта" : "Эта яхта в эти даты"} сдаётся минимум на ${nightsWord(r.need, lang)}, а вы выбрали ${nightsWord(r.nights, lang)}. Вы всё равно можете написать нам — мы проверим, возможен ли более короткий срок.`;
  if (lang !== "tr") return `${r.high ? "In high season (July–August) this yacht" : "On these dates this yacht"} is chartered for at least ${nightsWord(r.need, lang)}; you've picked ${nightsWord(r.nights, lang)}. You can still message us and we'll check whether a shorter stay is possible.`;
  return `${r.high ? "Bu yat yüksek sezonda (Temmuz–Ağustos)" : "Bu yat bu tarihlerde"} en az ${nightsWord(r.need, lang)} kiralanıyor; siz ${nightsWord(r.nights, lang)} seçtiniz. Yine de bize yazabilirsiniz, daha kısa bir süre mümkün mü birlikte bakalım.`;
}

// Günübirlik yatlarda (kategori adı "Günlük ...") en az gece kuralı gösterilmez.
export const isDayBoat = (b: { cat?: string; type: string }) => /g[üu]nl[üu]k|daily|day boat/i.test(b.cat || b.type);
