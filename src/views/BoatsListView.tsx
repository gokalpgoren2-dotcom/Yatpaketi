import { Fragment } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { BoatCard } from "@/components/BoatCard";
import { BoatIcon } from "@/components/BoatIcon";
import { FancySelect } from "@/components/FancySelect";
import { boatHas, filterBoats, filtersFrom, FEATURE_KEYS, type Boat, type FeatureKey, type Filters } from "@/lib/data";
import { FilterShell } from "@/components/filters/FilterShell";
import { Stepper } from "@/components/filters/Stepper";
import { PriceRange } from "@/components/filters/PriceRange";
import { ListPromo, type PromoKind } from "@/components/ListPromo";
import { QuickFaq } from "@/components/QuickFaq";
import { getContact, getListPromos } from "@/lib/content";
import { minDaily } from "@/lib/pricing";
import { getBoats, getCategories, getDestinations } from "@/lib/content";
import { href, t, type Lang } from "@/lib/i18n";
import { getSelling } from "@/lib/sales";

export type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

const WAVE = (y: number) => `M0 ${y} q180 -60 360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 V400 H0 z`;
const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const field = "w-full appearance-none rounded-xl border border-navy/10 bg-mist px-3.5 py-3 text-sm font-medium text-navy outline-none transition focus:border-turquoise focus:bg-white focus:ring-2 focus:ring-turquoise/25";
const lab = "mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-navy/50";
const chip = "cursor-pointer select-none rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-medium text-navy/75 transition hover:border-turquoise/60 peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-turquoise/40";

const PATHS = {
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11zM12 12.3a2.3 2.3 0 100-4.6 2.3 2.3 0 000 4.6z",
  users: "M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 11.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a3.5 3.5 0 00-2.5-3.35M15.5 4.6a3.5 3.5 0 010 6.8",
  bed: "M3 19V6M3 15h18v4M21 15v-3a3 3 0 00-3-3h-7v6M7 12.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  sliders: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4",
  chev: "M6 9l6 6 6-6",
  x: "M6 6l12 12M18 6L6 18",
  tag: "M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9zM7.5 7.5h.01",
};
function Ic({ d, className = "" }: { d: string; className?: string }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}><path d={d} /></svg>;
}

// Seçenekli düğme grubu (radyo): seçili olan lacivert dolu görünür.
function Pills({ name, value, options }: { name: string; value?: string; options: [string, string][] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([v, label]) => (
        <label key={v || "_"} className="relative">
          <input type="radio" name={name} value={v} defaultChecked={(value ?? "") === v} className="peer sr-only" />
          <span className={chip}>{label}</span>
        </label>
      ))}
    </div>
  );
}

export async function BoatsListView({ lang, sp }: { lang: Lang; sp: SP }) {
  const L = t(lang);
  const en = lang !== "tr";
  const ru = lang === "ru";
  const f: Filters = filtersFrom(sp);
  const [{ boats: all, sample }, destinations, categories, contact, promos, selling] = await Promise.all([getBoats(lang), getDestinations(lang), getCategories(lang), getContact(), getListPromos(), getSelling()]);
  // Talep modunda fiyat ve indirim filtreleri, fiyata göre sıralama yok sayılır (fiyatlar gizli).
  if (!selling) {
    delete f.min; delete f.max; delete f.indirim;
    if (f.sirala === "fiyat-artan" || f.sirala === "fiyat-azalan") delete f.sirala;
  }
  const list = filterBoats(all, f);
  const hasDates = Boolean(one(sp.giris) || one(sp.cikis));
  const base = href(lang, "/tekneler");

  // Seçili filtreler: her biri tek dokunuşla kaldırılabilir
  const pairs: [string, string][] = [];
  for (const [k, v] of Object.entries(sp)) for (const x of Array.isArray(v) ? v : [v]) if (x) pairs.push([k, x]);
  // Bir filtreyi kaldıran adres. "ozellik:jakuzi" gibi yazılırsa yalnızca o seçenek kalkar.
  const without = (key: string | string[]) => {
    const keys = Array.isArray(key) ? key : [key];
    const q = new URLSearchParams(pairs.filter(([k, v]) => !keys.includes(k) && !keys.includes(`${k}:${v}`)));
    const s = q.toString();
    return s ? `${base}?${s}` : base;
  };
  const destName = destinations.find((d) => d.slug === f.destinasyon)?.name;
  const eur = (n: number) => `€${n.toLocaleString(ru ? "ru-RU" : en ? "en-GB" : "tr-TR")}`;
  const active: [string, string | string[]][] = [];
  if (f.destinasyon) active.push([destName ?? f.destinasyon, "destinasyon"]);
  if (f.tip) active.push([f.tip, "tip"]);
  if (f.indirim) active.push([ru ? "Со скидкой" : en ? "On offer" : "İndirimli yatlar", "indirim"]);
  if (f.misafir) active.push([ru ? `от ${f.misafir} гостей` : en ? `${f.misafir}+ guests` : `${f.misafir}+ misafir`, "misafir"]);
  if (f.kabin) active.push([ru ? `от ${f.kabin} кают` : en ? `${f.kabin}+ cabins` : `${f.kabin}+ kabin`, "kabin"]);
  if (f.min !== undefined || f.max !== undefined) active.push([`${f.min !== undefined ? eur(f.min) : "€0"} – ${f.max !== undefined ? eur(f.max) : "∞"}`, ["min", "max"]]);
  if (f.uzunluk) active.push([`${f.uzunluk}+ m`, "uzunluk"]);
  if (f.yil) active.push([ru ? `Построена с ${f.yil} г.` : en ? `Built ${f.yil}+` : `${f.yil} ve sonrası`, "yil"]);
  if (f.kaptan) active.push([f.kaptan === "kaptanli" ? L.fWithCaptain : L.fNoCaptain, "kaptan"]);
  if (f.murettebat) active.push([f.murettebat === "var" ? L.fWithCrew : L.fNoCrew, "murettebat"]);
  // Tek dokunuşluk seçenekler: yalnızca en az bir yatta karşılığı olanlar gösterilir
  const FEAT_LABEL: Record<FeatureKey, [string, string, string]> = {
    luks: ["Lüks", "Luxury", "Люкс"],
    tur360: ["360° tur var", "360° tour", "Тур 360°"],
    klima247: ["7/24 klima", "24/7 A/C", "Кондиционер 24/7"],
    jakuzi: ["Jakuzi", "Jacuzzi", "Джакузи"],
    jetski: ["Jet ski", "Jet ski", "Гидроцикл"],
    wifi: ["Wi-Fi", "Wi-Fi", "Wi-Fi"],
  };
  const featLabel = (k: FeatureKey) => FEAT_LABEL[k][ru ? 2 : en ? 1 : 0];
  const feats = FEATURE_KEYS.map((k) => [k, all.filter((b) => boatHas(b, k)).length] as const).filter(([k, n]) => n > 0 || f.ozellik?.includes(k));
  for (const k of f.ozellik ?? []) active.push([featLabel(k), `ozellik:${k}`]);
  // Fiyat çubuğunun uçları: yatların en düşük günlük fiyatları
  const prices = all.map((b) => minDaily(b)).filter((v): v is number => v != null);
  const pLo = prices.length ? Math.floor(Math.min(...prices) / 50) * 50 : 0;
  const pHi = prices.length ? Math.ceil(Math.max(...prices) / 50) * 50 : 0;
  // Telefondaki canlı sayı için hafifletilmiş yat listesi (açıklama ve fotoğraflar olmadan)
  const lite: Boat[] = all.map((b) => ({ ...b, description: "", images: [], image: null, included: [], excluded: [] }));
  const offerCount = all.filter((b) => b.offer).length;
  // Liste arası tanıtım kartları için veriler
  const offerBoats = all.filter((b) => b.offer);
  const offerMax = Math.max(0, ...offerBoats.map((b) => b.offer?.percent ?? 0));
  const offerThumbs = offerBoats.map((b) => b.image).filter((x): x is string => Boolean(x)).slice(0, 3);
  const tourBoats = all.filter((b) => boatHas(b, "tur360"));
  const tourCount = tourBoats.length;
  const tourCover = tourBoats.map((b) => b.image).find(Boolean) ?? undefined;
  const promoKinds: PromoKind[] = [
    "wa",
    ...(offerCount > 0 && !f.indirim ? (["offer"] as const) : []),
    ...(tourCount > 0 && !f.ozellik?.includes("tur360") ? (["tur360"] as const) : []),
    "compare",
  ];
  const portCount = new Set(all.map((b) => b.port).filter(Boolean)).size;
  const stats: [string, string][] = [
    [String(all.length), ru ? "яхт в аренду" : en ? "yachts for charter" : "kiralık yat"],
    [String(categories.length), ru ? "типов яхт" : en ? "yacht types" : "yat tipi"],
    ...(portCount ? [[String(portCount), ru ? "портов отправления" : en ? "departure ports" : "kalkış limanı"] as [string, string]] : []),
  ];
  const moreCount = [f.uzunluk, f.yil, f.kaptan, f.murettebat].filter((x) => x !== undefined).length;

  return (
    <div lang={lang}>
      <Header lang={lang} />
      <main>
        {/* Başlık: diğer sayfalarla aynı lacivert dalgalı alan */}
        <section className="relative isolate overflow-hidden pb-20 pt-28 text-white lg:pb-44 lg:pt-36" style={{ background: "linear-gradient(160deg, #05204a 0%, #06264b 45%, #0b4a6e 80%, #0d6a86 100%)" }}>
          <div className="absolute inset-x-0 bottom-0 -z-10 h-28 overflow-hidden" aria-hidden>
            <svg className="wave-a absolute bottom-0 left-0 h-28 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={WAVE(150)} fill="rgba(255,255,255,0.08)" /></svg>
            <svg className="wave-b absolute bottom-0 left-0 h-20 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={WAVE(220)} fill="rgba(255,255,255,0.12)" /></svg>
            <svg className="absolute bottom-0 left-0 h-10 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0 60 q360 -50 720 0 t720 0 V100 H0z" fill="#ffffff" /></svg>
          </div>
          <div className={`${wrap} lg:flex lg:items-end lg:justify-between lg:gap-10`}>
            <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-turquoise">{L.listEyebrow}</p>
            <h1 className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] lg:text-6xl">{L.listTitle}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 lg:text-lg">
              {selling ? (ru ? "Выберите порт, тип яхты и количество гостей; при желании уточните по цене, длине и экипажу." : en ? "Pick a port, boat type and group size; refine with price, length and crew whenever you like." : "Liman, yat tipi ve kişi sayınızı seçin; dilerseniz fiyat, uzunluk ve mürettebatla daraltın.") : (ru ? "Выберите порт, тип яхты и количество гостей; при желании уточните по длине и экипажу." : en ? "Pick a port, boat type and group size; refine with length and crew whenever you like." : "Liman, yat tipi ve kişi sayınızı seçin; dilerseniz uzunluk ve mürettebatla daraltın.")}
            </p>
            </div>
            {all.length > 0 && (
              <dl className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:flex-nowrap">
                {stats.map(([v, k]) => (
                  <div key={k} className="min-w-[7.5rem] rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15 backdrop-blur">
                    <dt className="sr-only">{k}</dt>
                    <dd className="font-display text-2xl font-semibold leading-none">{v}</dd>
                    <dd className="mt-1.5 text-xs text-white/65">{k}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        <div className={`${wrap} relative -mt-10 lg:z-10 lg:-mt-32`}>
          <FilterShell
            boats={lite} initialCount={list.length} activeCount={active.length} clearHref={base}
            labels={{
              open: ru ? "Фильтры" : en ? "Filters" : "Filtreler",
              title: ru ? "Фильтры" : en ? "Filters" : "Filtreler",
              close: ru ? "Закрыть" : en ? "Close" : "Kapat",
              clear: ru ? "Сбросить" : en ? "Clear" : "Temizle",
              show: ru ? "Показать яхты: {n}" : en ? "Show {n} yachts" : "{n} yatı göster",
            }}
          >
          <form id="boat-filter" method="get" action={base} className="bg-white p-5 lg:rounded-3xl lg:p-7 lg:shadow-2xl lg:shadow-navy/15 lg:ring-1 lg:ring-navy/5">
            {/* Ana sayfadaki aramadan gelen tarihler kaybolmasın */}
            {one(sp.giris) && <input type="hidden" name="giris" value={one(sp.giris)} />}
            {one(sp.cikis) && <input type="hidden" name="cikis" value={one(sp.cikis)} />}

            {/* Yat tipi: ikonlu kartlar */}
            <p className={lab}>{L.fType}</p>
            <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
              {[{ slug: "all", name: L.all, value: "" }, ...categories.map((c) => ({ slug: c.slug, name: c.name, value: c.name }))].map((c) => (
                <label key={c.slug} className="relative shrink-0 snap-start">
                  <input type="radio" name="tip" value={c.value} defaultChecked={(f.tip ?? "") === c.value} className="peer sr-only" />
                  <span className="flex min-w-[6.5rem] cursor-pointer flex-col items-center gap-1.5 rounded-2xl border border-navy/10 bg-mist px-4 py-3 text-center text-xs font-semibold text-navy/70 transition hover:border-turquoise/60 peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-turquoise/40">
                    <BoatIcon name={c.slug} className="h-6 w-6" />
                    {c.name}
                  </span>
                </label>
              ))}
            </div>

            {/* Tek dokunuşluk seçenekler: indirimli yatlar (Admin > Kampanyalar) ve yat özellikleri */}
            {(offerCount > 0 || f.indirim || feats.length > 0) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {(offerCount > 0 || f.indirim) && (
                  <label className="relative">
                    <input type="checkbox" name="indirim" value="1" defaultChecked={Boolean(f.indirim)} className="peer sr-only" />
                    <span className={`${chip} inline-flex items-center gap-2 pl-3`}>
                      <Ic d={PATHS.tag} className="h-4 w-4 text-red-500" />
                      {ru ? "Со скидкой" : en ? "On offer" : "İndirimli yatlar"}
                      <span className="rounded-full bg-red-500 px-2 py-0.5 text-[0.7rem] font-bold text-white">{offerCount}</span>
                    </span>
                  </label>
                )}
                {feats.map(([k, n]) => (
                  <label key={k} className="relative">
                    <input type="checkbox" name="ozellik" value={k} defaultChecked={Boolean(f.ozellik?.includes(k))} className="peer sr-only" />
                    <span className={`${chip} inline-flex items-center gap-1.5`}>
                      {featLabel(k)}
                      <span className="text-[0.7rem] font-semibold opacity-60">{n}</span>
                    </span>
                  </label>
                ))}
              </div>
            )}

            {/* Liman, misafir, kabin ve gönder */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
              <div>
                <label className={lab} htmlFor="destinasyon">{L.fDest}</label>
                <FancySelect
                  id="destinasyon" name="destinasyon" title={L.fDest} defaultValue={f.destinasyon ?? ""}
                  icon={<Ic d={PATHS.pin} />}
                  options={[{ value: "", label: ru ? "Все порты" : en ? "All ports" : "Tüm limanlar", note: String(all.length) }, ...destinations.map((d) => ({ value: d.slug, label: d.name, note: String(all.filter((b) => b.destinations.includes(d.slug)).length) }))]}
                />
              </div>
              <div>
                <p className={lab}>{L.fGuests}</p>
                <Stepper name="misafir" label={L.fGuests} defaultValue={f.misafir ?? 0} max={40} anyLabel={L.fAny} icon={<Ic d={PATHS.users} className="text-turquoise-dark" />} less={L.lessGuests} more={L.moreGuests} />
              </div>
              <div>
                <p className={lab}>{L.fCabins}</p>
                <Stepper name="kabin" label={L.fCabins} defaultValue={f.kabin ?? 0} max={15} anyLabel={L.fAny} icon={<Ic d={PATHS.bed} className="text-turquoise-dark" />} less={ru ? "Меньше кают" : en ? "Fewer cabins" : "Kabin sayısını azalt"} more={ru ? "Больше кают" : en ? "More cabins" : "Kabin sayısını artır"} />
              </div>
              <button type="submit" className="hidden h-[46px] rounded-xl bg-turquoise px-7 text-sm font-semibold text-navy shadow-lg shadow-turquoise/25 transition hover:brightness-110 lg:block">
                {ru ? "Показать яхты" : en ? "Show yachts" : "Yatları göster"} · <span data-live-count>{list.length}</span>
              </button>
            </div>

            {/* Günlük fiyat: kaydırma çubuğu */}
            {pHi > pLo && (
              <div className="mt-5 lg:max-w-xl">
                <PriceRange
                  lo={pLo} hi={pHi} defaultMin={f.min} defaultMax={f.max} locale={L.locale}
                  label={ru ? "Цена за день (EUR)" : en ? "Daily price (EUR)" : "Günlük fiyat (EUR)"} note={L.priceNote}
                />
              </div>
            )}

            {/* Detaylı filtreler */}
            <details className="group mt-5 border-t border-navy/10 pt-4" open={moreCount > 0 || undefined}>
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
                <Ic d={PATHS.sliders} className="text-turquoise-dark" />
                {ru ? "Дополнительные фильтры" : en ? "More filters" : "Detaylı filtreler"}
                {moreCount > 0 && <span className="rounded-full bg-turquoise px-2 py-0.5 text-[0.7rem] font-bold text-navy">{moreCount}</span>}
                <Ic d={PATHS.chev} className="ml-auto text-navy/40 transition group-open:rotate-180" />
              </summary>

              <div className="mt-5 grid gap-x-8 gap-y-6 lg:grid-cols-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={lab} htmlFor="uzunluk">{L.fLength}</label>
                    <input id="uzunluk" name="uzunluk" type="number" min={0} inputMode="numeric" placeholder={ru ? "напр. 20" : en ? "e.g. 20" : "örn. 20"} defaultValue={f.uzunluk ?? ""} className={field} />
                  </div>
                  <div>
                    <label className={lab} htmlFor="yil">{L.fYear}</label>
                    <input id="yil" name="yil" type="number" min={1990} inputMode="numeric" placeholder={ru ? "напр. 2015" : en ? "e.g. 2015" : "örn. 2015"} defaultValue={f.yil ?? ""} className={field} />
                  </div>
                </div>
                <div>
                  <p className={lab}>{L.fCaptain}</p>
                  <Pills name="kaptan" value={f.kaptan} options={[["", L.fAny], ["kaptanli", L.fWithCaptain], ["kaptansiz", L.fNoCaptain]]} />
                </div>
                <div>
                  <p className={lab}>{L.fCrew}</p>
                  <Pills name="murettebat" value={f.murettebat} options={[["", L.fAny], ["var", L.fWithCrew], ["yok", L.fNoCrew]]} />
                </div>
                <div className="hidden items-end gap-3 lg:flex">
                  <button type="submit" className="rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-soft">{L.filter}</button>
                  <Link href={base} className="rounded-full px-5 py-2.5 text-sm font-semibold text-navy/60 ring-1 ring-navy/15 transition hover:text-navy">{L.clear}</Link>
                </div>
              </div>
            </details>
          </form>
          </FilterShell>
        </div>

        <div className={`${wrap} pb-14 pt-8`}>
          {sample && <p className="mb-3 text-sm text-navy/50">{L.sampleHome}</p>}
          {hasDates && <p className="mb-4 rounded-xl bg-mist px-4 py-3 text-sm text-navy/70">{L.datesNote}</p>}

          {/* Sonuç sayısı, seçili filtreler ve sıralama */}
          <div className="flex flex-col gap-4 border-b border-navy/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <p className="mr-2 font-display text-xl font-semibold text-navy" aria-live="polite">{L.foundN(list.length)}</p>
              {active.map(([label, key]) => (
                <Link key={label} href={without(key)} className="inline-flex items-center gap-1.5 rounded-full bg-turquoise/10 py-1.5 pl-3.5 pr-2.5 text-xs font-semibold text-turquoise-dark transition hover:bg-turquoise/20" aria-label={`${label} — ${L.clear}`}>
                  {label}<Ic d={PATHS.x} className="h-3.5 w-3.5" />
                </Link>
              ))}
              {active.length > 1 && <Link href={base} className="text-xs font-semibold text-navy/50 underline-offset-4 hover:text-navy hover:underline">{ru ? "Очистить всё" : en ? "Clear all" : "Tümünü temizle"}</Link>}
            </div>
            <div className="flex shrink-0 items-center gap-2 text-sm text-navy/60">
              <span>{L.fSort}</span>
              <FancySelect
                compact autoSubmit form="boat-filter" name="sirala" title={L.fSort} defaultValue={f.sirala ?? ""}
                options={[{ value: "", label: L.sRec }, ...(selling ? [{ value: "fiyat-artan", label: L.sPriceAsc }, { value: "fiyat-azalan", label: L.sPriceDesc }] : []), { value: "yeni", label: L.sNew }, { value: "uzunluk", label: L.sLength }]}
              />
            </div>
          </div>

          {list.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((b, i) => {
                // Her 5 yattan sonra yat kartı boyutunda bir tanıtım kartı: 5 yat + 1 kart ızgarayı her ekranda tam doldurur
                // (bilgisayarda 3, tablette 2 sütun). Sırayla farklı kartlar gelir; verisi olmayan kart atlanır.
                const slot = (i + 1) % 5 === 0 && i < list.length - 1 ? (i + 1) / 5 : 0;
                const kind = slot ? promoKinds[slot - 1] : undefined;
                return (
                  <Fragment key={b.slug}>
                    <BoatCard b={b} lang={lang} />
                    {kind && (
                      <ListPromo
                        kind={kind} lang={lang} whatsapp={contact.whatsapp} image={promos[kind]}
                        offer={{ count: offerCount, maxPct: offerMax, thumbs: offerThumbs, href: `${base}?indirim=1` }}
                        tour={{ count: tourCount, cover: tourCover, href: `${base}?ozellik=tur360` }}
                      />
                    )}
                  </Fragment>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl bg-mist p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-turquoise-dark shadow-sm"><BoatIcon name="compass" className="h-7 w-7" /></span>
              <p className="mx-auto mt-4 max-w-md text-navy/70">{all.length === 0 ? L.noneYet : L.noMatch}</p>
              {all.length > 0 && <Link href={base} className="mt-5 inline-block rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white">{ru ? "Сбросить фильтры" : en ? "Clear filters" : "Filtreleri temizle"}</Link>}
            </div>
          )}

          <QuickFaq lang={lang} className="mt-12" />

          <div className="mt-10 flex flex-col items-start gap-5 overflow-hidden rounded-3xl p-8 text-white sm:flex-row sm:items-center sm:justify-between lg:p-10" style={{ background: "linear-gradient(135deg, #06264b 0%, #0b4a6e 60%, #0d6a86 100%)" }}>
            <div>
              <p className="font-display text-2xl font-semibold">{ru ? "Не нашли подходящую яхту?" : en ? "Can't find the right yacht?" : "Aradığınız yatı bulamadınız mı?"}</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">{ru ? "Напишите даты и количество гостей — мы подберём варианты, которых ещё нет на сайте." : en ? "Tell us your dates and group size — we'll find options that aren't on the site yet." : "Tarihlerinizi ve kişi sayınızı yazın; sitede henüz yer almayan seçenekleri de sizin için bulalım."}</p>
            </div>
            <Link href={href(lang, "/iletisim")} className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-turquoise">{ru ? "Написать нам" : en ? "Contact us" : "Bize yazın"}</Link>
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
