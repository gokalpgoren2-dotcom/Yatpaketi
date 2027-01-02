import type { Metadata } from "next";
import { getCategories } from "@/lib/content";
import { CategoryView } from "@/views/CategoryView";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCategories("en")).find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: ({ gulet: "Gulet Charter Turkey | Göcek, Fethiye, Bodrum, Marmaris", "luks-yat": "Luxury Yacht Charter Turkey | Göcek, Bodrum, Fethiye", yelkenli: "Sailing Yacht & Catamaran Charter Turkey | Göcek, Marmaris", motoryat: "Motor Yacht Charter Turkey | Göcek, Fethiye, Bodrum" } as Record<string, string>)[c.slug] ?? `${c.name} Charter in Turkey | Göcek, Fethiye, Bodrum`,
    description: `${c.name} charter options and boats in Türkiye.`,
    alternates: { canonical: `/en/tekne-tipleri/${c.slug}`, languages: { tr: `/tekne-tipleri/${c.slug}`, en: `/en/tekne-tipleri/${c.slug}`, ru: `/ru/tekne-tipleri/${c.slug}` } },
  };
}

export default async function CategoryPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CategoryView lang="en" slug={slug} />;
}
