import { Photo } from "./Photo";
import Link from "next/link";
import { SearchBar } from "./SearchBar";
import { HeroMap } from "./HeroMap";
import type { Destination } from "@/lib/data";
import type { HomeContent, Category } from "@/lib/content";
import { href, t, type Lang } from "@/lib/i18n";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const wave = (y: number) => `M0 ${y} q180 -60 360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 V400 H0 z`;
const delay = (s: number) => ({ animationDelay: `${s}s` });

// Güven satırı ikonları (ince çizgi)
const TRUST_IC: Record<string, string> = {
  heritage: "M12 4v15M8 8h8M5 13a7 7 0 0 0 14 0M5 13H3M21 13h-2M12 4a1.6 1.6 0 1 0 0-.01",
  fleet: "M12 3v12M12 5l6 8h-6M12 7l-5 6h5M3 17c3 3 15 3 18 0",
  check: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4ZM9 12l2 2 4-4",
  chat: "M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z",
};
export type TrustItem = { icon: keyof typeof TRUST_IC; text: string };

export function Hero({ home, destinations, categories = [], lang = "tr", whatsapp = "", trust = [] }: { home: HomeContent; destinations: Destination[]; categories?: Category[]; lang?: Lang; whatsapp?: string; trust?: TrustItem[] }) {
  const L = t(lang);
  const ru = lang === "ru", en = lang !== "tr";
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(ru ? "Здравствуйте, я хочу арендовать яхту. Даты и количество человек: " : en ? "Hello, I'd like to charter a yacht. Dates and group size: " : "Merhaba, yat kiralamak istiyorum. Tarih ve kişi sayısı: ")}` : "";
  return (
    <section className={`relative isolate flex flex-col overflow-hidden bg-navy pt-16 text-center lg:pt-20 ${home.heroImage ? "sm:min-h-[34rem] lg:min-h-[40rem]" : "sm:min-h-[34rem] lg:min-h-[42rem]"}`}>
      {home.heroImage ? (
        <>
          <div className="absolute inset-0 -z-20"><Photo src={home.heroImage} alt="" priority sizes="100vw" className="object-cover" /></div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/55 via-navy/25 to-navy/70" />
        </>
      ) : (
        <>
          {/* Fotoğraf yüklenene kadar kıyı haritası. Panel > Site İçeriği'nden fotoğraf eklenir. */}
          <div className="absolute inset-0 -z-20" style={{ background: "linear-gradient(180deg, #0a5a9c 0%, #1189c4 55%, #22b0cc 100%)" }} />
          {/* Telefonda harita silik bir zemin, arama kutusunun arkasında kalır; güven satırının üstünde biter */}
          <div className={`pointer-events-none absolute inset-x-0 top-0 -z-10 opacity-30 sm:pointer-events-auto sm:opacity-100 lg:bottom-0 ${trust.length ? "bottom-11" : "bottom-0"}`}><HeroMap destinations={destinations} lang={lang} /></div>
        </>
      )}

      <div className="flex flex-1 items-center">
      <div className={`pointer-events-none mx-auto w-full px-5 pt-6 sm:pt-10 lg:pt-12 ${home.heroImage ? "max-w-4xl pb-6 sm:pb-10 lg:pb-14" : "max-w-4xl pb-6 sm:pb-[17rem] lg:max-w-7xl lg:px-10 lg:pb-12"}`}>
       <div className={home.heroImage ? "" : "lg:max-w-[34rem] lg:text-left"}>
        <h1 className="fade-up font-[family-name:var(--font-urbanist),var(--font-inter),sans-serif] text-[2.05rem] font-bold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_24px_rgba(6,38,75,0.45)] sm:text-5xl lg:text-[3.3rem]" style={delay(0)}>
          {/* Arama için ana başlığın başında anahtar kelime; panelde yazılan büyük başlık aynen altında kalır */}
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.22em] text-turquoise [text-shadow:none] sm:mb-3 sm:text-xs">{ru ? "Аренда яхт и гулетов" : en ? "Yacht & gulet charter" : "Yat kiralama ve mavi tur"}</span>
          {home.title}
        </h1>
        <p className={`fade-up mt-2.5 max-w-xl text-sm leading-relaxed sm:mt-5 sm:text-base text-white/90 [text-shadow:0_1px_12px_rgba(6,38,75,0.5)] lg:text-lg ${home.heroImage ? "mx-auto" : "mx-auto lg:mx-0"}`} style={delay(0.12)}>
          {home.subtitle}
        </p>
        <div className="fade-up pointer-events-auto mt-4 sm:mt-7" style={delay(0.25)}>
          <SearchBar destinations={destinations} categories={categories} lang={lang} />
        </div>
        <div className={`fade-up pointer-events-auto mt-2.5 flex flex-col items-center gap-3 sm:mt-4 sm:flex-row sm:flex-wrap sm:gap-x-5 ${home.heroImage ? "sm:justify-center" : "sm:justify-center lg:justify-start"}`} style={delay(0.35)}>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-white sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-5 sm:text-sm ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20 sm:w-auto">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] sm:h-7 sm:w-7 text-white" aria-hidden><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" /></svg></span>
            {ru ? "Спросить в WhatsApp" : en ? "Ask on WhatsApp" : "WhatsApp'tan sorun"}
          </a>
        )}
        <p className="hidden text-sm text-white/90 sm:block">
          <span className="font-semibold">{L.popular}</span>{" "}
          {destinations.slice(0, 5).map((d, i) => (
            <span key={d.slug}>
              {i > 0 && <span aria-hidden> • </span>}
              <Link href={`${href(lang, "/tekneler")}?destinasyon=${d.slug}`} className="underline decoration-white/50 underline-offset-4 hover:decoration-white">{d.name}</Link>
            </span>
          ))}
        </p>
        </div>
       </div>
      </div>
      </div>
      {trust.length > 0 && (
        <div className="relative w-full border-t border-white/10 bg-navy/45 backdrop-blur-sm">
          <ul className={`no-scrollbar mx-auto flex h-11 w-full max-w-7xl items-center gap-7 overflow-x-auto whitespace-nowrap px-5 text-[13px] text-white/85 lg:gap-10 lg:px-10 ${home.heroImage ? "lg:justify-center" : ""}`}>
            {trust.map((it) => (
              <li key={it.text} className="flex shrink-0 items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-turquoise" aria-hidden><path d={TRUST_IC[it.icon]} /></svg>
                {it.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
