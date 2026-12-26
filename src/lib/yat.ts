// Görünen Türkçe metinlerde "tekne" yerine "yat" yazılır (sitenin kuralı).
// Veritabanındaki metne dokunmaz, yalnızca gösterirken çevirir. Bağlantı adresleri (/tekneler, /tekne-tipleri…) aynı kalır.
const SUFFIX: Record<string, string> = {
  "": "", ler: "lar", leri: "ları", lerin: "ların", lere: "lara", lerde: "larda", lerden: "lardan", lerle: "larla",
  lerimiz: "larımız", lerimizi: "larımızı", lerimizde: "larımızda", lerdeki: "lardaki",
  si: "ı", sidir: "ıdır", sinin: "ının", sine: "ına", sinde: "ında", sindeki: "ındaki", sini: "ını", siyle: "ıyla", sinden: "ından",
  de: "ta", dedir: "tadır", den: "tan", deki: "taki", deyken: "tayken", ye: "a", yi: "ı", nin: "ın", yle: "la", niz: "ınız", nizi: "ınızı", nizde: "ınızda",
};
// "sürat teknesi" gibi küçük motorlu teknelere "bot" denir.
const BOT: Record<string, string> = { si: "botu", siyle: "botuyla", leri: "botları", ler: "botları", "": "botu" };

export function yatla(s: string): string {
  if (!s || !/tekne/i.test(s)) return s;
  // Markdown bağlantı adreslerini ve yolları korumak için parçalara ayır
  return s
    .split(/(\]\([^)]*\)|https?:\/\/\S+|\/[\w/-]*tekne[\w/-]*)/)
    .map((part, i) => {
      if (i % 2 === 1) return part;
      return part
        .replace(/(sürat|Sürat) tekne(si|siyle|leri|ler)?(?![\p{L}])/gu, (_m, w: string, x = "") => `${w} ${BOT[x] ?? "botu"}`)
        .replace(/(?<![\p{L}\-_])([Tt])ekne([a-zçğıöşü]*)(?![\p{L}\-_])/gu, (m, t: string, x: string) => (x in SUFFIX ? (t === "T" ? "Y" : "y") + "at" + SUFFIX[x] : m));
    })
    .join("");
}
