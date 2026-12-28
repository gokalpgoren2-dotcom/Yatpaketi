import type { Metadata } from "next";
import { DestinationView } from "@/views/DestinationView";
import { JsonLd } from "@/components/JsonLd";
import { portCrumbs } from "@/lib/seo";
import { boatsFor } from "@/lib/data";
import { getBoats, getDestinations } from "@/lib/content";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [destinations, { boats }] = await Promise.all([getDestinations(), getBoats()]);
  const d = destinations.find((x) => x.slug === slug);
  if (!d) return {};
  return {
    title: d.seoTitle || `${d.name} Yat ve Tekne Kiralama | Gulet, Motoryat, Katamaran`,
    description: d.seoDescription || `${d.name} yat ve tekne kiralama: ${d.name} çıkışlı gulet, motoryat, katamaran ve yelkenli seçenekleri. ${d.intro.slice(0, 110)}`,
    alternates: { canonical: `/limanlar/${d.slug}`, languages: { tr: `/limanlar/${d.slug}`, en: `/en/limanlar/${d.slug}`, ru: `/ru/limanlar/${d.slug}` } },
    // Gerçek yat yokken sayfa indekslenmez.
    // Yatı olmayan liman sayfası boş kalacağı için Google'a kapalı; yatı olanlar açık.
    ...(boatsFor(boats, d.slug).length > 0 ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = (await getDestinations()).find((x) => x.slug === slug);
  return (
    <>
      {d && <JsonLd data={portCrumbs("tr", d.name, d.slug)} />}
      <DestinationView lang="tr" slug={slug} />
    </>
  );
}
