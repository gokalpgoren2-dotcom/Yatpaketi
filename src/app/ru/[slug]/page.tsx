import type { Metadata } from "next";
import { ArticlePage, postMetadata } from "@/components/PostPages";
import { LandingPage, landingMetadata } from "@/components/Landing";
import { landingFor } from "@/lib/landings";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  // Arama kelimesi sayfaları (src/lib/landings.ts) önce bakılır; yoksa panelden yazılan sabit sayfa
  const lm = landingMetadata(slug, "ru");
  if (lm) return lm;
  return postMetadata("page", slug, "ru");
}

export default async function StaticPageRu({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const L = landingFor(slug, "ru");
  if (L) return <LandingPage L={L} lang="ru" />;
  return <ArticlePage lang="ru" kind="page" slug={slug} />;
}
