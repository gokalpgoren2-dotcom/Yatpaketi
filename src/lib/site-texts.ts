import { createClient } from "@supabase/supabase-js";
import { cached } from "./cache";
import { supabaseConfigured } from "./supabase/config";
import { FAQ_DEFAULT, type FaqItem } from "./faq";
import { yatla } from "./yat";
import { CULTURE } from "./culture";

const read = cached(readRaw, "site-texts:read");

// Panelden kaydedilen sayfa metinleri (site_texts tablosu). Kayıt yoksa ya da tablo henüz yoksa koddaki varsayılanlar kullanılır.
async function readRaw(key: string): Promise<any | null> {
  if (!supabaseConfigured()) return null;
  try {
    const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await db.from("site_texts").select("data").eq("key", key).maybeSingle();
    if (error || !data) return null;
    return data.data;
  } catch {
    return null;
  }
}

export async function getFaqItems(): Promise<FaqItem[]> {
  const d = await read("faq");
  const items = Array.isArray(d?.items) ? (d.items as FaqItem[]) : FAQ_DEFAULT;
  // Sitede gösterilirken Türkçe metinlerde "tekne" yerine "yat" yazılır; paneldeki kayıt değişmez.
  return items.map((f) => ({ ...f, qTr: yatla(f.qTr ?? ""), aTr: yatla(f.aTr ?? "") }));
}

export type CultureData = typeof CULTURE;
export async function getCulture(): Promise<CultureData> {
  const d = await read("culture");
  if (!d) return CULTURE;
  return { tr: { ...CULTURE.tr, ...(d.tr ?? {}) }, en: { ...CULTURE.en, ...(d.en ?? {}) } };
}

import { ABOUT } from "./about";
export type AboutData = typeof ABOUT;
export async function getAbout(): Promise<AboutData> {
  const d = await read("about");
  if (!d) return ABOUT;
  return { tr: { ...ABOUT.tr, ...(d.tr ?? {}) }, en: { ...ABOUT.en, ...(d.en ?? {}) } };
}

import { SERVICES } from "./services";
export type ServicesData = typeof SERVICES;
export async function getServices(): Promise<ServicesData> {
  const d = await read("services");
  if (!d) return SERVICES;
  return { tr: { ...SERVICES.tr, ...(d.tr ?? {}) }, en: { ...SERVICES.en, ...(d.en ?? {}) } };
}

export async function getFeaturedOrder(): Promise<string[]> {
  const d = await read("featured");
  return Array.isArray(d?.order) ? d.order : [];
}

import { publicImageUrl as _pub } from "./supabase/config";
// Destinasyon yazılarındaki ek fotoğraflar: { yazı-adresi: [yol, ...] } (site_texts: dest_photos)
export async function getDestPhotos(slug: string): Promise<string[]> {
  const d = await read("dest_photos");
  const list = d?.[slug];
  return Array.isArray(list) ? (list.map((x: string) => _pub(x)).filter(Boolean) as string[]) : [];
}
