import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { href, type Lang } from "@/lib/i18n";

// Var olmayan adres açıldığında gösterilen sayfa: sitenin kendi tasarımında, menü ve ana sayfaya dönüşle.
// Dile göre: app/not-found.tsx (TR), app/en/not-found.tsx, app/ru/not-found.tsx.

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";

const TXT = {
  tr: { eyebrow: "Sayfa bulunamadı", h1: "Bu koyda", h2: "demir atacak yer yok.", p: "Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir. Ana sayfaya dönebilir ya da yatlarımıza göz atabilirsiniz.", home: "Ana sayfaya dön", boats: "Yatları incele", contact: "Bize yazın" },
  en: { eyebrow: "Page not found", h1: "There's no place", h2: "to anchor in this cove.", p: "The page you're looking for may have moved or never existed. Head back to the home page or browse our yachts.", home: "Back to home", boats: "Browse yachts", contact: "Contact us" },
  ru: { eyebrow: "Страница не найдена", h1: "В этой бухте", h2: "негде бросить якорь.", p: "Возможно, страница переехала или никогда не существовала. Вернитесь на главную или посмотрите наши яхты.", home: "На главную", boats: "Смотреть яхты", contact: "Написать нам" },
};

export function NotFoundView({ lang }: { lang: Lang }) {
  const T = TXT[lang];
  return (
    <div lang={lang}>
      <Header lang={lang} />
      <main>
        <section className="bg-gradient-to-r from-navy to-[#0b4a66] pb-16 pt-28 text-white lg:pb-24 lg:pt-36">
          <div className={wrap}>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-turquoise">404 · {T.eyebrow}</p>
            <h1 className="font-display mt-4 text-4xl font-medium leading-tight lg:text-6xl">{T.h1}<br /><span className="text-turquoise">{T.h2}</span></h1>
            <p className="mt-6 max-w-xl text-white/80 lg:text-lg">{T.p}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "/")} className="rounded-full bg-turquoise px-6 py-3 text-sm font-semibold text-white hover:bg-turquoise-dark">{T.home}</Link>
              <Link href={href(lang, "/tekneler")} className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/20">{T.boats}</Link>
              <Link href={href(lang, "/iletisim")} className="rounded-full px-6 py-3 text-sm font-semibold text-white/80 hover:text-white">{T.contact}</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
