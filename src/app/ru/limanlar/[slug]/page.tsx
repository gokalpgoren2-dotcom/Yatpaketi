import type { Metadata } from "next";
import { boatsFor } from "@/lib/data";
import { getBoats, getDestinations } from "@/lib/content";
import { DestinationView } from "@/views/DestinationView";
import { JsonLd } from "@/components/JsonLd";
import { portCrumbs } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [destinations, { boats }] = await Promise.all([getDestinations("ru"), getBoats("ru")]);
  const d = destinations.find((x) => x.slug === slug);
  if (!d) return {};
  return {
    title: `Аренда яхт и гулетов: ${d.name}, Турция`,
    description: `Аренда гулетов, моторных яхт, катамаранов и парусников с отправлением из: ${d.name}. ${d.intro.slice(0, 120)}`,
    alternates: { canonical: `/ru/limanlar/${d.slug}`, languages: { tr: `/limanlar/${d.slug}`, en: `/en/limanlar/${d.slug}`, ru: `/ru/limanlar/${d.slug}` } },
    // Yatı olmayan liman sayfası boş kalacağı için Google'a kapalı; yatı olanlar açık.
    ...(boatsFor(boats, d.slug).length > 0 ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function DestinationPageRu({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = (await getDestinations("ru")).find((x) => x.slug === slug);
  return (
    <>
      {d && <JsonLd data={portCrumbs("ru", d.name, d.slug)} />}
      <DestinationView lang="ru" slug={slug} />
    </>
  );
}
