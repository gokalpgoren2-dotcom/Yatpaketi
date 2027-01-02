import type { Metadata } from "next";
import { ArticlePage, postMetadata } from "@/components/PostPages";
import { LandingPage, landingMetadata } from "@/components/Landing";
import { landingFor } from "@/lib/landings";

export const revalidate = 60;

// Hakkımızda, SSS gibi sabit sayfalar (panel > Yazılar > "Sabit sayfa"). Yayında olmayan adres 404 verir.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  // Arama kelimesi sayfaları (src/lib/landings.ts) önce bakılır; yoksa panelden yazılan sabit sayfa
  const lm = landingMetadata(slug, "tr");
  if (lm) return lm;
  return postMetadata("page", slug);
}

export default async function StaticPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const L = landingFor(slug, "tr");
  if (L) return <LandingPage L={L} lang="tr" />;
  return <ArticlePage kind="page" slug={slug} />;
}
