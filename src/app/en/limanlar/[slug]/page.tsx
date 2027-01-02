import type { Metadata } from "next";
import { boatsFor } from "@/lib/data";
import { getBoats, getDestinations } from "@/lib/content";
import { DestinationView } from "@/views/DestinationView";
import { JsonLd } from "@/components/JsonLd";
import { portCrumbs } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [destinations, { boats }] = await Promise.all([getDestinations("en"), getBoats("en")]);
  const d = destinations.find((x) => x.slug === slug);
  if (!d) return {};
  return {
    title: d.seoTitle || `${d.name} Yacht Charter | Gulet & Boat Rental in ${d.name}, Turkey`,
    description: `${d.name} yacht charter and private boat rental in Türkiye: gulet, motor yacht, catamaran and sailing yacht charter with crew. ${d.intro.slice(0, 100)}`,
    alternates: { canonical: `/en/limanlar/${d.slug}`, languages: { tr: `/limanlar/${d.slug}`, en: `/en/limanlar/${d.slug}`, ru: `/ru/limanlar/${d.slug}` } },
    // Yatı olmayan liman sayfası boş kalacağı için Google'a kapalı; yatı olanlar açık.
    ...(boatsFor(boats, d.slug).length > 0 ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function DestinationPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = (await getDestinations("en")).find((x) => x.slug === slug);
  return (
    <>
      {d && <JsonLd data={portCrumbs("en", d.name, d.slug)} />}
      <DestinationView lang="en" slug={slug} />
    </>
  );
}
