import { Header } from "@/components/Header";
import { Hero, type TrustItem } from "@/components/Hero";
import { Blog, CampaignBoats, Destinations, FeaturedBoats, FinalCta, Footer, HowItWorks, RoutesShowcase, WhyUs } from "@/components/Sections";
import { getBoats, getCategories, getContact, getDestinations, getHome } from "@/lib/content";
import { getPosts } from "@/lib/posts";
import { getAbout, getFeaturedOrder } from "@/lib/site-texts";
import { pick } from "@/lib/ru";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";

export async function HomeView({ lang }: { lang: Lang }) {
  const [home, dests, cats, { boats, sample }, posts] = await Promise.all([
    getHome(lang), getDestinations(lang), getCategories(lang), getBoats(lang), lang === "tr" ? getPosts(["guide", "blog"], 9) : Promise.resolve([]),
  ]);
  const [pref, routes, regions, contact, about] = await Promise.all([getFeaturedOrder(), getPosts("route", undefined, lang), getPosts("destination", undefined, lang), getContact(), getAbout()]);
  const rank = (s: string) => { const i = pref.indexOf(s); return i < 0 ? 9999 : i; };
  const featured = boats.filter((b) => b.featured).sort((a, b) => rank(a.slug) - rank(b.slug));
  const shown = featured.length > 0 ? featured : boats.slice(0, 6);
  const onOffer = boats.filter((b) => b.offer).sort((a, b) => (b.offer?.percent ?? 0) - (a.offer?.percent ?? 0));
  // İlk ekranın altındaki ince güven satırı: Hakkımızda rakamları, yayındaki yat sayısı ve "Neden Yatpaketi" maddeleri
  const ru = lang === "ru", en = lang !== "tr";
  const L = t(lang);
  const heritage = ((pick(about, lang).stats ?? []) as string[][]).find(([v]) => v && !v.includes("{"));
  const trust: TrustItem[] = [
    ...(heritage ? [{ icon: "heritage" as const, text: `${heritage[0]} ${heritage[1]}` }] : []),
    ...(!sample && boats.length > 0 ? [{ icon: "fleet" as const, text: ru ? `${boats.length} яхт в нашем портфолио` : en ? `${boats.length} yachts in our portfolio` : `Portföyümüzde ${boats.length} yat` }] : []),
    ...(L.why[0]?.[1] ? [{ icon: "check" as const, text: L.why[0][1].replace(/\.$/, "") }] : []),
    ...(L.why[3]?.[1] ? [{ icon: "chat" as const, text: L.why[3][1].replace(/\.$/, "") }] : []),
  ];
  return (
    <div lang={lang}>
      <Header lang={lang} />
      <main>
        <Hero home={home} destinations={dests} categories={cats} lang={lang} whatsapp={contact.whatsapp} trust={trust} />
        <FeaturedBoats items={shown} sample={sample} cats={cats} lang={lang} />
        <CampaignBoats items={onOffer} lang={lang} />
        <HowItWorks lang={lang} />
        <WhyUs lang={lang} />
        {/* Instagram bölümü kullanıcının isteğiyle şimdilik kapalı (27 Ara 2026). Geri açmak için bu satırı geri koyun: <InstagramStoriesBar lang={lang} /> */}
        <Destinations items={dests} lang={lang} />
        <RoutesShowcase routes={routes} regions={regions} lang={lang} />
        <Blog items={posts} lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
