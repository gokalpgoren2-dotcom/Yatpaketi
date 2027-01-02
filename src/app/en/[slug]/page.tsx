import type { Metadata } from "next";
import { ArticlePage, postMetadata } from "@/components/PostPages";
import { LandingPage, landingMetadata } from "@/components/Landing";
import { landingFor } from "@/lib/landings";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  // Arama kelimesi sayfaları (src/lib/landings.ts) önce bakılır; yoksa panelden yazılan sabit sayfa
  const lm = landingMetadata(slug, "en");
  if (lm) return lm;
  return postMetadata("page", slug, "en");
}

export default async function StaticPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const L = landingFor(slug, "en");
  if (L) return <LandingPage L={L} lang="en" />;
  return <ArticlePage lang="en" kind="page" slug={slug} />;
}
