import type { Metadata } from "next";
import { NotFoundView } from "@/views/NotFoundView";

export const metadata: Metadata = { title: "Sayfa bulunamadı", robots: { index: false, follow: true } };

export default function NotFound() {
  return <NotFoundView lang="tr" />;
}
