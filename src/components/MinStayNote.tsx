import { minStayWarning, requiredNights, type MinStay } from "@/lib/minstay";
import type { Lang } from "@/lib/i18n";

// Seçilen tarih yatın en az kiralama süresinden kısaysa kibar bir uyarı gösterir; talep göndermeyi engellemez.
export function MinStayNote({ minStay, start, end, lang }: { minStay?: MinStay; start: string; end: string; lang: Lang }) {
  if (!minStay) return null;
  const r = requiredNights(minStay, start, end);
  if (!r || r.nights >= r.need) return null;
  return (
    <p role="status" className="flex gap-2.5 rounded-2xl bg-amber-50 p-3.5 text-sm leading-relaxed text-amber-900 ring-1 ring-amber-200">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-0.5 shrink-0"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
      <span>{minStayWarning(r, lang)}</span>
    </p>
  );
}
