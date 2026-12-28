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
  const { boat: b } = await getBoatBySlug(slug);
  if (!b) return {};
  return {
    title: b.port && b.type ? `${b.name} | ${b.port} ${b.type} Kiralama` : [b.name, b.type && `${b.type} Kiralama`, b.port].filter(Boolean).join(" | "),
    description: `${b.port ? `${b.port} çıkışlı ` : ""}${b.name}${b.type ? ` ${b.type.toLowerCase()}` : ""} kiralama: ${b.guests} misafir${b.cabins ? `, ${b.cabins} kabin` : ""}${b.length ? `, ${b.length} m` : ""}${b.captained ? ", mürettebatlı" : ""}. ${priceText(b, "tr")}${b.port ? ` ${b.port} yat ve tekne kiralamada` : ""} WhatsApp ile hızlı teklif alın.`.replace(/\s+/g, " ").trim(),
    alternates: { canonical: `/tekneler/${b.slug}`, languages: { tr: `/tekneler/${b.slug}`, en: `/en/tekneler/${b.slug}`, ru: `/ru/tekneler/${b.slug}` } },
  };
}

export default async function BoatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { boat } = await getBoatBySlug(slug, "tr");
  return (
    <>
      {boat && <JsonLd data={boatLd(boat, "tr")} />}
      <BoatView lang="tr" slug={slug} />
    </>
  );
}
