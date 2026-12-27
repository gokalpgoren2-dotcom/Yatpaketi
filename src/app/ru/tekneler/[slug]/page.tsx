import type { Metadata } from "next";
import { getBoatBySlug, getBoats } from "@/lib/content";
import { BoatView } from "@/views/BoatView";
import { JsonLd } from "@/components/JsonLd";
import { boatLd, priceText } from "@/lib/seo";

export const revalidate = 60;
export const maxDuration = 30;

// Yat sayfaları yayına alınırken önceden hazırlanır; ilk ziyaretçi de beklemeden açar.
export async function generateStaticParams() {
  const { boats, sample } = await getBoats();
  return sample ? [] : boats.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { boat: b } = await getBoatBySlug(slug, "ru");
  if (!b) return {};
  return {
    title: [b.name, b.type && `Аренда: ${b.type}`, b.port].filter(Boolean).join(" | "),
    description: `${b.name}: гостей — ${b.guests}${b.cabins ? `, кают — ${b.cabins}` : ""}${b.length ? `, ${b.length} м` : ""}.${b.port ? ` Отправление: ${b.port}.` : ""} ${priceText(b, "ru")} Аренда яхты в Турции.`.replace(/\s+/g, " ").trim(),
    alternates: { canonical: `/ru/tekneler/${b.slug}`, languages: { tr: `/tekneler/${b.slug}`, en: `/en/tekneler/${b.slug}`, ru: `/ru/tekneler/${b.slug}` } },
  };
}

export default async function BoatPageRu({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { boat } = await getBoatBySlug(slug, "ru");
  return (
    <>
      {boat && <JsonLd data={boatLd(boat, "ru")} />}
      <BoatView lang="ru" slug={slug} />
    </>
  );
}
