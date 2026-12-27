import { SocialLinks, socialList } from "./SocialLinks";
import { Scroller } from "./Scroller";
import { Photo } from "./Photo";
import { ContactBubble } from "./ContactBubble";
import Link from "next/link";
import { Logo } from "./Logo";
import { BoatCard } from "./BoatCard";
import { BoatIcon } from "./BoatIcon";
import { Placeholder } from "./Placeholder";
import { PortArt } from "./PortArt";
import { type Boat, type Destination } from "@/lib/data";
import type { Category } from "@/lib/content";
import { getContact } from "@/lib/content";
import { formatPhone } from "@/lib/phone";
import { getNavInfo, type Post } from "@/lib/posts";
import { gt } from "@/lib/guide-text";
import { PostCard, PostThumb, kindLabel, postHref } from "./PostCard";
import { RouteChart } from "./RouteChart";
import { RouteCard } from "./RouteList";
import { CountUp } from "./CountUp";
import { ROUTE_UI, toCard } from "@/lib/routes";
import { regionMapFor } from "@/lib/region-maps";
import { getAbout } from "@/lib/site-texts";
import { href, t, type Lang } from "@/lib/i18n";
import { pick } from "@/lib/ru";

function Heading({ eyebrow, title, id, action, dark = false }: { eyebrow: string; title: string; id?: string; action?: { href: string; label: string }; dark?: boolean }) {
  return (
    <div id={id} className="mb-5 flex scroll-mt-24 flex-wrap items-end justify-between gap-4 lg:mb-6">
      <div className="max-w-2xl">
        <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${dark ? "text-turquoise" : "text-turquoise-dark"}`}>{eyebrow}</p>
        <h2 className={`font-display mt-1.5 text-[1.45rem] font-semibold leading-tight sm:mt-2 sm:text-3xl lg:text-4xl ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      </div>
      {action && (
        <Link href={action.href} className={`group flex items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-[13px] font-semibold ring-1 transition sm:gap-3 sm:py-2 sm:pl-5 sm:pr-2 sm:text-sm ${dark ? "text-white ring-white/25 hover:bg-white/10" : "text-navy ring-navy/15 hover:ring-turquoise"}`}>
          {action.label}
          <span className={`flex h-7 w-7 items-center justify-center rounded-full transition group-hover:translate-x-0.5 sm:h-8 sm:w-8 ${dark ? "bg-turquoise text-navy" : "bg-navy text-white group-hover:bg-turquoise"}`} aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}

const SEC_WAVE = (y: number) => `M0 ${y} q180 -60 360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 V400 H0 z`;
function Ic({ d, size = 22 }: { d: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
}

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";

export function Categories({ items, lang = "tr" }: { items: Category[]; lang?: Lang }) {
  const L = t(lang);
  return (
    <section className="pb-2 pt-10 lg:pt-14">
      <div className={wrap}>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-turquoise-dark">{L.byType}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:flex-wrap">
          {items.map((c) => (
            <Link
              key={c.slug}
              href={href(lang, `/tekne-tipleri/${c.slug}`)}
              className="group flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-navy ring-1 ring-navy/10 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10 hover:ring-turquoise lg:pr-7"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise-dark transition group-hover:bg-turquoise group-hover:text-white"><BoatIcon name={c.slug} /></span>
              <span className="min-w-0 truncate">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedBoats({ items, sample, cats = [], lang = "tr" }: { items: Boat[]; sample: boolean; cats?: Category[]; lang?: Lang }) {
  const L = t(lang);
  return (
    <section className="pb-6 pt-8 lg:pb-8 lg:pt-12">
      <div className={wrap}>
        <Heading id="tekneler" eyebrow={L.featuredEyebrow} title={L.featuredTitle} action={{ href: href(lang, "/tekneler"), label: L.allBoatsBtn }} />
        {cats.length > 0 && (
          <div className="no-scrollbar -mx-5 -mt-1 mb-6 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:-mt-2 lg:flex-wrap lg:px-0">
            {cats.map((c) => (
              <Link key={c.slug} href={href(lang, `/tekne-tipleri/${c.slug}`)} className="group flex shrink-0 items-center gap-2.5 rounded-full bg-mist py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-turquoise-dark transition group-hover:bg-turquoise group-hover:text-white"><BoatIcon name={c.slug} /></span>
                {c.name}
              </Link>
            ))}
          </div>
        )}
        {sample && <p className="-mt-4 mb-6 text-sm text-navy/50">{L.sampleHome}</p>}
        {items.length === 0 ? (
          <p className="rounded-3xl bg-mist p-8 text-center text-navy/70">{L.noBoatsHome}</p>
        ) : (
          <Scroller className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-4 sm:gap-5 lg:mx-0 lg:gap-6 lg:px-0">
            {items.map((b) => (
              <div key={b.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
                <BoatCard b={b} lang={lang} />
              </div>
            ))}
          </Scroller>
        )}
      </div>
    </section>
  );
}

// Kampanyalı yatlar: Admin > Kampanyalar'da geçerli kampanyası olan yatlar, en yüksek indirim başta.
// Geçerli kampanya yoksa bölüm hiç görünmez.
export function CampaignBoats({ items, lang = "tr" }: { items: Boat[]; lang?: Lang }) {
  if (items.length === 0) return null;
  const ru = lang === "ru", en = lang !== "tr";
  return (
    <section className="py-6 lg:py-8">
      <div className={wrap}>
        <Heading id="kampanyalar" eyebrow={ru ? "Акции" : en ? "Special offers" : "Kampanya"} title={ru ? "Яхты со скидкой" : en ? "Yachts on offer" : "Kampanyalı yatlar"} />
        <Scroller className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-4 sm:gap-5 lg:mx-0 lg:gap-6 lg:px-0">
          {items.map((b) => (
            <div key={b.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
              <BoatCard b={b} lang={lang} />
            </div>
          ))}
        </Scroller>
      </div>
    </section>
  );
}

const STEP_IC = ["M4 5h16v11H8l-4 4V5ZM8 9h8M8 12h5", "M4 6h16v14H4zM8 3v4M16 3v4M4 10h16M9 15l2 2 4-4", "M12 3v13l7-1L12 3ZM11 6v9H6l5-9ZM3 19c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"];
export function HowItWorks({ lang = "tr" }: { lang?: Lang }) {
  const L = t(lang);
  const steps = L.steps;
  return (
    <section className="py-6 lg:py-8">
      <div className={wrap}>
        <div className="relative isolate overflow-hidden rounded-[2rem] px-5 py-7 sm:rounded-[2.5rem] sm:px-10 sm:py-10 lg:px-14 lg:py-14" style={{ background: "linear-gradient(150deg, #05204a 0%, #0a3f63 55%, #0b6a86 100%)" }}>
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 overflow-hidden opacity-70" aria-hidden>
            <svg className="wave-a absolute bottom-0 left-0 h-24 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={SEC_WAVE(160)} fill="rgba(127,220,230,0.14)" /></svg>
          </div>
          <Heading dark eyebrow={L.howEyebrow} title={L.howTitle} action={{ href: href(lang, "/kiralama-sureci"), label: lang === "ru" ? "Процесс аренды" : lang !== "tr" ? "Charter process" : "Kiralama süreci" }} />
          <ol className="relative grid gap-2.5 sm:gap-5 md:grid-cols-3 lg:gap-6">
            <span className="absolute left-8 right-8 top-[2.6rem] hidden h-0.5 bg-[repeating-linear-gradient(90deg,rgba(127,220,230,0.45)_0_10px,transparent_10px_20px)] md:block" aria-hidden />
            {steps.map(([n, title, d], i) => (
              <li key={n} className="relative flex items-start gap-3.5 rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.1] sm:block sm:rounded-3xl sm:p-6 lg:p-7">
                <div className="flex shrink-0 items-center justify-between">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-turquoise text-navy shadow-lg shadow-turquoise/25 sm:h-14 sm:w-14 sm:rounded-2xl"><Ic d={STEP_IC[i % 3]} size={20} /></span>
                  <span className="font-display hidden text-5xl font-semibold text-white/10 sm:inline">{n}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-white sm:mt-6 sm:text-xl">{title}</h3>
                  <p className="mt-0.5 text-[13px] leading-snug text-white/70 sm:mt-2 sm:text-sm sm:leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Destinations({ items, lang = "tr" }: { items: Destination[]; lang?: Lang }) {
  const L = t(lang);
  return (
    <section className="bg-mist py-8 lg:py-12">
      <div className={wrap}>
        <Heading id="limanlar" eyebrow={L.destEyebrow} title={L.destTitle} action={{ href: href(lang, "/limanlar"), label: L.seeAll }} />
        <Scroller center className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:gap-6 lg:px-0">
          {items.map((d, i) => (
            <Link
              key={d.slug}
              href={href(lang, `/limanlar/${d.slug}`)}
              className="group relative aspect-[4/5] w-[58%] shrink-0 snap-start overflow-hidden rounded-[1.5rem] shadow-lg shadow-navy/10 sm:w-[42%] sm:rounded-[1.75rem] lg:w-[23.5%]"
            >
              <PortArt slug={d.slug} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 font-display text-xs font-semibold text-navy shadow backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-turquoise">{d.slug.includes("yunan") ? (lang === "ru" ? "Греция" : lang !== "tr" ? "Greece" : "Yunanistan") : L.country}</p>
                <h3 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">{d.name}</h3>
                <div className="mt-1 flex items-end justify-between gap-3">
                  <p className="line-clamp-2 text-sm text-white/80">{d.blurb}</p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur transition group-hover:bg-turquoise group-hover:text-navy group-hover:ring-turquoise" aria-hidden>→</span>
                </div>
              </div>
            </Link>
          ))}
        </Scroller>
      </div>
    </section>
  );
}

export function RentalModes({ lang = "tr" }: { lang?: Lang }) {
  const L = t(lang);
  const modes = [
    { title: L.modes[0][0], text: L.modes[0][1], hue: 178, href: "/tekneler?kiralama=gunluk" },
    { title: L.modes[1][0], text: L.modes[1][1], hue: 200, href: "/tekneler?kiralama=haftalik" },
    { title: L.modes[2][0], text: L.modes[2][1], hue: 225, href: "/tekneler?tip=L%C3%BCks%20Yat" },
  ];
  return (
    <section className="py-10 lg:py-14">
      <div className={wrap}>
        <Heading eyebrow={L.modesEyebrow} title={L.modesTitle} />
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {modes.map((m) => (
            <Link key={m.title} href={href(lang, m.href)} className="group relative flex min-h-[15rem] items-end overflow-hidden rounded-3xl p-6 text-white lg:min-h-[19rem] lg:p-8">
              <Placeholder hue={m.hue} className="absolute inset-0 transition duration-500 group-hover:scale-105" label={false} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/65 to-navy/25" />
              <div className="relative [text-shadow:0_1px_8px_rgb(0_0_0/0.35)]">
                <h3 className="font-display text-2xl">{m.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">{m.text}</p>
                <span className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy">{L.seeBoats}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Routes({ lang = "tr" }: { lang?: Lang }) {
  const L = t(lang);
  return (
    <section className="py-10 lg:py-14">
      <div className={wrap}>
        <div className="rounded-[2rem] bg-navy p-6 text-white sm:p-10 lg:p-14">
          <div id="mavi-yolculuk" className="mb-6 scroll-mt-24 max-w-2xl lg:mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-turquoise">{L.routesEyebrow}</p>
            <h2 className="font-display text-3xl font-medium lg:text-4xl">{L.routesTitle}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {L.routes.map(([name, days, stops]) => (
              <div key={name} className="rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10">
                <p className="inline-block rounded-full bg-turquoise px-3 py-1 text-xs font-semibold">{days}</p>
                <h3 className="font-display mt-4 text-2xl">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{stops}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_IC = [
  "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4ZM9 12l2 2 4-4",
  "M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z",
  "M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM12 2v3M12 19v3M2 12h3M19 12h3",
  "M12 20s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.5-8 11-8 11Z",
];
export function WhyUs({ lang = "tr" }: { lang?: Lang }) {
  const L = t(lang);
  const items = L.why;
  return (
    <section className="py-6 lg:py-8" id="hakkimizda">
      <div className={wrap}>
        <Heading eyebrow={L.whyEyebrow} title={L.whyTitle} action={{ href: href(lang, "/hakkimizda"), label: lang === "ru" ? "О нас" : lang !== "tr" ? "About us" : "Hakkımızda" }} />
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {items.map(([title, d], i) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl bg-white p-3.5 ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10 hover:ring-turquoise/40 sm:rounded-[1.75rem] sm:p-6 lg:p-7">
              <span className="absolute -right-2 -top-5 hidden font-display text-[6.5rem] sm:block font-semibold leading-none text-navy/[0.04] transition group-hover:text-turquoise/15" aria-hidden>{i + 1}</span>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-turquoise/15 sm:h-12 sm:w-12 sm:rounded-2xl text-turquoise-dark transition duration-300 group-hover:bg-navy group-hover:text-turquoise"><Ic d={WHY_IC[i % WHY_IC.length]} /></span>
              <h3 className="font-display relative mt-3 text-[15px] font-semibold leading-snug text-navy sm:mt-5 sm:text-lg">{title}</h3>
              <p className="relative mt-1 text-xs leading-snug text-navy/65 sm:mt-2 sm:text-sm sm:leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Ana sayfa: Yatpaketi Rehberi, dergi düzeni (solda öne çıkan yazı, sağda liste).
export function Blog({ items, lang = "tr" }: { items: Post[]; lang?: Lang }) {
  const L = t(lang);
  if (lang !== "tr") return null;
  if (items.length === 0) return null;
  const [first, ...rest] = items;
  const list = rest.slice(0, 4);
  return (
    <section className="py-8 lg:py-10" id="blog">
      <div className={wrap}>
        <Heading eyebrow={L.blogEyebrow} title={L.blogTitle} action={{ href: "/rehber", label: L.allPosts }} />
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Link href={postHref(first, lang)} className="group relative isolate flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-[1.5rem] sm:min-h-[26rem] sm:rounded-[2rem] text-white shadow-xl shadow-navy/10 lg:col-span-7 lg:min-h-[34rem]">
            <div className="absolute inset-0 -z-10"><PostThumb p={first} sizes="(min-width:1024px) 58vw, 100vw" /></div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="p-5 sm:p-6 lg:p-10">
              <span className="inline-block rounded-full bg-turquoise px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">{kindLabel(first.kind, lang)}</span>
              <h3 className="font-display mt-3 max-w-xl text-[1.4rem] font-semibold leading-tight sm:mt-4 sm:text-3xl lg:text-4xl">{first.title}</h3>
              {first.excerpt && <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/80 sm:mt-3 sm:text-base">{first.excerpt}</p>}
              <span className="mt-4 inline-flex sm:mt-6 items-center gap-3 text-sm font-semibold">
                Okumaya başlayın
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy transition group-hover:translate-x-1 group-hover:bg-turquoise" aria-hidden>→</span>
              </span>
            </div>
          </Link>
          <ul className="flex flex-col gap-3 lg:col-span-5">
            {list.map((p, i) => (
              <li key={p.slug} className={`flex-1 ${i >= 2 ? "hidden lg:block" : ""}`}>
                <Link href={postHref(p, lang)} className="group flex h-full items-center gap-4 rounded-[1.5rem] bg-white p-2.5 pr-4 ring-1 ring-navy/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/10 hover:ring-turquoise/40">
                  <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-[1rem] bg-mist sm:w-28"><PostThumb p={p} i={i + 1} sizes="112px" /></div>
                  <div className="min-w-0 flex-1 py-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-turquoise-dark">{kindLabel(p.kind, lang)}</p>
                    <h3 className="font-display mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-navy sm:text-lg">{p.title}</h3>
                    {p.excerpt && <p className="mt-1 line-clamp-1 text-sm text-navy/55">{p.excerpt}</p>}
                  </div>
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition group-hover:bg-turquoise group-hover:text-white sm:flex" aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Ana sayfa: klasik rotalar vitrini (hareketli rota şeması, rota kartları, bölgeler).
export function RoutesShowcase({ routes, regions, lang = "tr" }: { routes: Post[]; regions: Post[]; lang?: Lang }) {
  if (routes.length === 0) return null;
  const en = lang !== "tr";
  const ru = lang === "ru";
  const cards = routes.map((r) => toCard(r, lang));
  const feature = cards.find((c) => c.slug === "bodrum-gocek") ?? cards.find((c) => !c.loop) ?? cards[0];
  const ports = new Set(cards.map((c) => c.from)).size;
  const others = cards.filter((c) => c.slug !== feature.slug).slice(0, 6);
  const U = ROUTE_UI[lang];
  return (
    <section className="relative isolate overflow-hidden pb-10 pt-10 text-white lg:pb-16 lg:pt-14" style={{ background: "linear-gradient(160deg, #05204a 0%, #06264b 45%, #0b4a6e 80%, #0d6a86 100%)" }}>
      <svg className="absolute left-0 top-0 -z-10 h-10 w-full rotate-180" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden><path d="M0 60 q360 -50 720 0 t720 0 V100 H0z" fill="#f7f9fa" /></svg>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-28 overflow-hidden" aria-hidden>
        <svg className="wave-a absolute bottom-0 left-0 h-28 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={SEC_WAVE(150)} fill="rgba(255,255,255,0.06)" /></svg>
        <svg className="wave-b absolute bottom-0 left-0 h-20 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={SEC_WAVE(220)} fill="rgba(255,255,255,0.09)" /></svg>
        <svg className="absolute bottom-0 left-0 h-10 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0 60 q360 -50 720 0 t720 0 V100 H0z" fill="#ffffff" /></svg>
      </div>
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-turquoise">{ru ? "Классические маршруты" : en ? "Classic routes" : "Klasik rotalar"}</p>
            <h2 className="font-display mt-3 text-[1.9rem] font-semibold leading-[1.05] sm:text-4xl lg:text-6xl">{ru ? "Ваш маршрут уже проложен." : en ? "Your voyage, already charted." : "Rotanız hazır, sadece yelken açın."}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{ru ? "Проверенные маршруты «голубого круиза», расписанные по дням: какая бухта, какой вечер, какая гавань." : en ? "Tried-and-tested blue voyage routes, planned day by day: which cove, which evening, which harbour." : "Denenmiş mavi yolculuk rotaları, gün gün planlanmış: hangi gün hangi koy, hangi akşam hangi liman."}</p>
            <ul className="mt-6 flex gap-10">
              <li><span className="font-display block text-4xl font-semibold text-turquoise sm:text-5xl">{cards.length}</span><span className="text-sm text-white/65">{ru ? "маршрутов" : en ? "routes" : "rota"}</span></li>
              <li><span className="font-display block text-4xl font-semibold text-turquoise sm:text-5xl">{ports}</span><span className="text-sm text-white/65">{ru ? "портов отправления" : en ? "departure ports" : "kalkış limanı"}</span></li>
              <li><span className="font-display block text-4xl font-semibold text-turquoise sm:text-5xl">7</span><span className="text-sm text-white/65">{ru ? "дней каждый" : en ? "days each" : "günlük program"}</span></li>
            </ul>
            <Link href={href(lang, "/rotalar")} className="group mt-8 inline-flex items-center gap-3 rounded-full bg-turquoise py-2 pl-6 pr-2 text-sm font-semibold text-navy shadow-lg shadow-turquoise/30 transition hover:brightness-110">
              {ru ? "Все маршруты" : en ? "Explore all routes" : "Tüm rotaları keşfedin"}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white transition group-hover:translate-x-0.5" aria-hidden>→</span>
            </Link>
          </div>
          <Link href={feature.href} className="group relative block">
            <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-turquoise/25 blur-3xl" aria-hidden />
            <div className="aspect-[600/340] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/15 transition duration-500 group-hover:-translate-y-1">
              <RouteChart id={`home-${feature.slug}`} stops={feature.chart} loop={feature.loop} label={U.chartLabel} />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl bg-white p-3 pl-5 text-navy shadow-xl lg:left-8 lg:right-auto lg:min-w-[22rem]">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-turquoise-dark">{U.days(feature.days)} · {feature.loop ? U.loop : U.oneway}</p>
                <p className="truncate font-display text-lg font-semibold">{feature.title}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white transition group-hover:bg-turquoise" aria-hidden>→</span>
            </div>
          </Link>
        </div>

        {others.length > 0 && (
          <div className="mt-10 lg:mt-14">
            <Scroller className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-4 sm:gap-5 lg:mx-0 lg:gap-6 lg:px-0">
              {others.map((r) => <div key={r.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]"><RouteCard r={r} lang={lang} /></div>)}
            </Scroller>
          </div>
        )}

        {regions.length > 0 && (
          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.28em] text-turquoise">{ru ? "Направления" : en ? "Destinations" : "Destinasyonlar"}</p>
            <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
              {regions.map((r) => {
                const map = regionMapFor("destination", r.slug);
                return (
                  <Link key={r.slug} href={href(lang, `/destinasyonlar/${r.slug}`)} className="group flex shrink-0 items-center gap-2.5 rounded-full bg-white/[0.07] py-1.5 pl-1.5 pr-4 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white hover:text-navy">
                    <span className="relative h-8 w-8 overflow-hidden rounded-full bg-navy ring-1 ring-white/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {map && <img src={map} alt="" loading="lazy" className="h-full w-full object-cover" />}
                    </span>
                    {r.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Ana sayfa kapanışı: büyük çağrı, WhatsApp, güven rakamları.
export async function FinalCta({ lang = "tr" }: { lang?: Lang }) {
  const en = lang !== "tr";
  const ru = lang === "ru";
  const [c, about] = await Promise.all([getContact(), getAbout()]);
  const stats = ((pick(about, lang).stats ?? []) as string[][]).slice(0, 2);
  const wa = c.whatsapp ? `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(ru ? "Здравствуйте, я хочу арендовать яхту. Даты и количество человек: " : en ? "Hello, I'd like to charter a boat. Dates and group size: " : "Merhaba, yat kiralamak istiyorum. Tarih ve kişi sayısı: ")}` : href(lang, "/iletisim");
  return (
    <section className="pb-10 pt-4 lg:pb-12">
      <div className={wrap}>
        <div className="relative isolate overflow-hidden rounded-[2rem] px-5 py-8 text-white sm:rounded-[2.5rem] sm:px-7 sm:py-10 lg:px-16 lg:py-14" style={{ background: "linear-gradient(135deg, #06264b 0%, #0b4a6e 55%, #0d6a86 100%)" }}>
          <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-turquoise/25 blur-3xl" aria-hidden />
          <svg className="boat-bob absolute -right-6 bottom-6 -z-10 h-64 w-64 text-white/[0.07] lg:right-10 lg:h-80 lg:w-80" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 3v13l7-1L12 3ZM11 6v9H6l5-9ZM4 17h16l-2 3H6l-2-3Z" /></svg>
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 overflow-hidden opacity-70" aria-hidden>
            <svg className="wave-a absolute bottom-0 left-0 h-24 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={SEC_WAVE(160)} fill="rgba(127,220,230,0.16)" /></svg>
            <svg className="wave-c absolute bottom-0 left-0 h-14 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={SEC_WAVE(240)} fill="rgba(6,38,75,0.35)" /></svg>
          </div>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-turquoise">{ru ? "Готовы, когда готовы вы" : en ? "Ready when you are" : "Hazır olduğunuzda"}</p>
              <h2 className="font-display mt-3 text-[2rem] font-semibold leading-[1.05] sm:mt-4 sm:text-4xl lg:text-7xl">{ru ? <>Первый шаг —<br /><span className="text-turquoise">просто сообщение.</span></> : en ? <>The first step is<br /><span className="text-turquoise">just a message.</span></> : <>İlk adım<br /><span className="text-turquoise">sadece bir mesaj.</span></>}</h2>
              <p className="mt-6 max-w-xl text-lg text-white/75">{ru ? "Напишите даты, количество гостей и регион вашей мечты. Мы подберём подходящую яхту и маршрут и будем рядом, пока вы не вернётесь на берег." : en ? "Tell us your dates, group size and the region you dream of. We'll find the right boat and route, and stay with you until you're back on shore." : "Tatil tarihinizi, kişi sayınızı ve hayalinizdeki bölgeyi yazın. Size uygun yatı ve rotayı bulalım, kıyıya dönene kadar yanınızda olalım."}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={wa} target={c.whatsapp ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-2.5 rounded-full bg-turquoise px-7 py-4 text-sm font-semibold text-navy shadow-lg shadow-turquoise/30 transition hover:brightness-110">
                  <Ic d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" size={18} />{ru ? "Написать в WhatsApp" : en ? "Write on WhatsApp" : "WhatsApp'tan yazın"}
                </a>
                <Link href={href(lang, "/tekneler")} className="rounded-full px-7 py-4 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10">{ru ? "Смотреть яхты" : en ? "Browse boats" : "Yatları inceleyin"}</Link>
              </div>
            </div>
            <div className="space-y-3">
              {stats.map(([v, l]) => (
                <div key={l} className="flex items-center gap-5 rounded-3xl bg-white/[0.07] p-5 ring-1 ring-white/10 backdrop-blur">
                  <CountUp value={v} className="font-display w-24 shrink-0 text-4xl font-semibold text-turquoise lg:text-5xl" />
                  <span className="text-sm leading-snug text-white/75">{l}</span>
                </div>
              ))}
              {(c.phone || c.email) && (
                <div className="flex flex-col gap-1 rounded-3xl bg-white/[0.07] p-5 text-sm ring-1 ring-white/10 backdrop-blur">
                  {c.phone && <a href={`tel:+${c.phone}`} className="font-semibold hover:text-turquoise">{formatPhone(c.phone)}</a>}
                  {c.email && <a href={`mailto:${c.email}`} className="text-white/70 hover:text-turquoise">{c.email}</a>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOT_WAVE = (y: number) => `M0 ${y} q180 -60 360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 V400 H0 z`;

export async function Footer({ lang = "tr" }: { lang?: Lang } = {}) {
  const L = t(lang);
  const [c, nav] = await Promise.all([getContact(), getNavInfo(lang)]);
  const hasGuide = nav.hasGuides || nav.hasDestinations || nav.hasRoutes || nav.hasPackages || nav.hasProcess;
  const explore = [
    { href: href(lang, "/tekneler"), label: L.navBoats },
    { href: href(lang, "/limanlar"), label: L.navDest },
    { href: href(lang, "/hizmetlerimiz"), label: L.navServices },
    ...(hasGuide ? [{ href: href(lang, "/rehber"), label: L.navGuide }] : []),
  ];
  const company = [
    { href: href(lang, "/hakkimizda"), label: L.navAbout },
    { href: href(lang, "/iletisim"), label: L.navContact },
    { href: "/musteri", label: L.customerLogin },
  ];
  return (
    <footer id="iletisim" className="relative isolate scroll-mt-20 overflow-hidden pb-24 pt-14 text-sm text-white/80" style={{ background: "linear-gradient(180deg, #05224a 0%, #0a3d73 45%, #0d5f94 78%, #1d8fb0 100%)" }}>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(127,220,230,0.28)_0%,rgba(127,220,230,0)_70%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 overflow-hidden" aria-hidden>
        <svg className="wave-a absolute bottom-0 left-0 h-32 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={FOOT_WAVE(150)} fill="rgba(255,255,255,0.14)" /></svg>
        <svg className="wave-b absolute bottom-0 left-0 h-24 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={FOOT_WAVE(220)} fill="rgba(255,255,255,0.2)" /></svg>
        <svg className="wave-c absolute bottom-0 left-0 h-16 w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none"><path d={FOOT_WAVE(280)} fill="rgba(6,38,75,0.55)" /></svg>
      </div>
      <ContactBubble whatsapp={c.whatsapp} phone={c.phone} phoneLabel={formatPhone(c.phone)} email={c.email} socials={socialList(c)} />
      <div className={`${wrap} flex flex-col justify-between gap-6 md:flex-row`}>
        <div>
          <div className="inline-block rounded-xl bg-white px-4 py-2"><Logo height={32} /></div>
          <p className="mt-2 max-w-xs">{L.footTag}</p>
          <p className="mt-3">Fethiye, Muğla</p>
          {(c.phone || c.email) && (
            <p className="mt-3 flex flex-col gap-1">
              {c.phone && <a href={`tel:+${c.phone}`} className="hover:text-white">{formatPhone(c.phone)}</a>}
              {c.email && <a href={`mailto:${c.email}`} className="break-all hover:text-white">{c.email}</a>}
            </p>
          )}
          <div className="mt-5"><SocialLinks c={c} /></div>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 md:gap-x-16">
          {[explore, company].map((col, k) => (
            <ul key={k} className="flex flex-col gap-2.5">
              {col.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
            </ul>
          ))}
        </div>
      </div>
      <p className={`${wrap} mt-8 border-t border-white/15 pt-6`}>© {new Date().getFullYear()} yatpaketi. {L.rights}</p>
    </footer>
  );
}
