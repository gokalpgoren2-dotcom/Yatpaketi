import type { Metadata } from "next";
import { HomeView } from "@/views/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { getContact } from "@/lib/content";
import { orgLd } from "@/lib/seo";

// Panelden yapılan değişiklikler en geç bir dakika içinde görünür.
export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Yat ve Tekne Kiralama | Gulet, Göcek, Fethiye, Bodrum, Marmaris | Yatpaketi" },
  description:
    "Göcek, Fethiye, Bodrum, Marmaris ve Bozburun çıkışlı yat ve tekne kiralama: gulet, motoryat, katamaran ve yelkenli. Günlük fiyatlar, mürettebatlı yatlar, WhatsApp ile hızlı teklif.",
  alternates: { canonical: "/", languages: { tr: "/", en: "/en", ru: "/ru", "x-default": "/" } },
};

export default async function Home() {
  const contact = await getContact();
  return (
    <>
      <JsonLd data={orgLd(contact, "tr")} />
      <HomeView lang="tr" />
    </>
  );
}
