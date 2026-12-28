import type { Metadata } from "next";
import { BoatsListView, type SP } from "@/views/BoatsListView";

export const metadata: Metadata = {
  title: "Kiralık Yat ve Tekneler | Gulet, Motoryat, Katamaran",
  description: "Kiralık yat ve tekne seçenekleri: gulet, motoryat, katamaran ve yelkenli. Liman, tarih, kişi sayısı ve fiyata göre filtreleyin.",
  alternates: { canonical: "/tekneler", languages: { tr: "/tekneler", en: "/en/tekneler", ru: "/ru/tekneler" } },
};

export const revalidate = 60;

export default async function BoatsPage({ searchParams }: { searchParams: Promise<SP> }) {
  return <BoatsListView lang="tr" sp={await searchParams} />;
}
