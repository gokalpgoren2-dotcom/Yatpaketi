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
  const { boat: b } = await getBoatBySlug(slug, "en");
  if (!b) return {};
  return {
    title: b.port && b.type ? `${b.name} | ${b.type} Charter in ${b.port}` : [b.name, b.type && `${b.type} Charter`, b.port].filter(Boolean).join(" | "),
    description: `${b.name}${b.type ? ` ${b.type.toLowerCase()}` : ""} charter${b.port ? ` from ${b.port}, Türkiye` : ""}: ${b.guests} guests${b.cabins ? `, ${b.cabins} cabins` : ""}${b.length ? `, ${b.length} m` : ""}${b.captained ? ", with crew" : ""}. ${priceText(b, "en")} Get a quick quote on WhatsApp.`.replace(/\s+/g, " ").trim(),
    alternates: { canonical: `/en/tekneler/${b.slug}`, languages: { tr: `/tekneler/${b.slug}`, en: `/en/tekneler/${b.slug}`, ru: `/ru/tekneler/${b.slug}` } },
  };
}

export default async function BoatPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { boat } = await getBoatBySlug(slug, "en");
  return (
    <>
      {boat && <JsonLd data={boatLd(boat, "en")} />}
      <BoatView lang="en" slug={slug} />
    </>
  );
}
