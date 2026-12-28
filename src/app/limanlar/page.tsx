import type { Metadata } from "next";
import { DestinationsView } from "@/views/DestinationsView";

export const metadata: Metadata = {
  title: "Limanlar | Yat ve Tekne Kiralama Çıkış Noktaları",
  description: "Bodrum, Göcek, Fethiye, Marmaris, Bozburun, Datça ve Kaş çıkışlı yat ve tekne kiralama seçenekleri ve rotaları.",
  alternates: { canonical: "/limanlar", languages: { tr: "/limanlar", en: "/en/limanlar", ru: "/ru/limanlar" } },
};

export const revalidate = 60;

export default function DestinationsPage() {
  return <DestinationsView lang="tr" />;
}
