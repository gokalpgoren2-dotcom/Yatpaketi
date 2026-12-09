import { getPosts, getStories, igUser } from "@/lib/instagram";
import { StoryViewer } from "./StoryViewer";

// Ana sayfa: dikey story kartları. Yayında story varsa onlar ("Şimdi denizde", süreyle);
// yoksa son paylaşımlar süresiz gösterilir, böylece eski tarih yazısı görünmez ve şerit boş kalmaz.
export async function InstagramStoriesBar({ lang }: { lang: "tr" | "en" | "ru" }) {
  const [stories, posts] = await Promise.all([getStories(), getPosts()]);
  const user = igUser();
  const en = lang !== "tr";
  const ru = lang === "ru";
  const live = stories.length > 0;
  const items = live ? stories : posts.slice(0, 8);
  const profile = `https://www.instagram.com/${user}/`;
  return (
    <section aria-label="Instagram" className="pb-10 pt-2 lg:pb-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-4 lg:mb-5">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-turquoise-dark">
              {live && <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" /></span>}
              Instagram · @{user}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-semibold leading-tight text-navy sm:text-3xl">{live ? (ru ? "Прямо с моря" : en ? "Live from the sea" : "Şimdi denizde") : ru ? "Моменты с моря" : en ? "Moments from the sea" : "Denizden kareler"}</h2>
          </div>
          <a href={profile} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-navy ring-1 ring-navy/15 transition hover:ring-turquoise">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
            {ru ? "Подписаться" : en ? "Follow" : "Takip et"}
          </a>
        </div>

        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 pt-1 lg:mx-0 lg:gap-4 lg:px-0">
          {items.length > 0 ? (
            <StoryViewer items={items} user={user} lang={lang} mode={live ? "story" : "post"} />
          ) : (
            // Instagram bağlı değil: boş kartlar
            Array.from({ length: 6 }).map((_, i) => (
              <span key={i} aria-hidden className="block h-[218px] w-[128px] shrink-0 rounded-[20px] bg-gradient-to-br from-mist to-[#e3f1f4] lg:h-[268px] lg:w-[158px]" />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
