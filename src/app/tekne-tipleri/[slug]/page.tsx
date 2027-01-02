import type { Metadata } from "next";
import { getCategories } from "@/lib/content";
import { CategoryView } from "@/views/CategoryView";

export const revalidate = 60;

// Panelde SEO başlığı girilmemiş tiplerin Google başlığı (çok aranan yazımlar: "luks", "luxury", "sailing", "gulet tatili")
const TYPE_TITLE: Record<string, string> = {
  gulet: "Gulet Kiralama ve Gulet Tatili | Göcek, Fethiye, Bodrum, Marmaris",
  "luks-yat": "Lüks Yat Kiralama (Luxury Yacht) | Göcek, Bodrum, Fethiye",
  yelkenli: "Yelkenli Kiralama (Sailing) ve Katamaran Kiralama | Göcek, Marmaris",
  motoryat: "Motoryat Kiralama | Göcek, Fethiye, Bodrum Motoryat ve Tekne Kiralama",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCategories()).find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: c.seoTitle || TYPE_TITLE[c.slug] || `${c.name} Kiralama | Göcek, Fethiye, Bodrum, Marmaris`,
    description: c.seoDescription || `${c.name} kiralama: Göcek, Fethiye, Bodrum ve Marmaris çıkışlı kiralık ${c.name.toLowerCase()} seçenekleri ve fiyatları. Yat ve tekne kiralamada WhatsApp ile hızlı teklif.`,
    alternates: { canonical: `/tekne-tipleri/${c.slug}`, languages: { tr: `/tekne-tipleri/${c.slug}`, en: `/en/tekne-tipleri/${c.slug}`, ru: `/ru/tekne-tipleri/${c.slug}` } },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CategoryView lang="tr" slug={slug} />;
}
