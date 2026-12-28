import { createClient } from "@supabase/supabase-js";
import { cached } from "./cache";
import { supabaseConfigured } from "./supabase/config";
import type { Boat } from "./data";

// Satış modu / Talep modu (Yönetim > Ayarlar > "Fiyat ve rezervasyon").
// - Talep modu (varsayılan): fiyatlar, indirimler ve kampanyalar sitede hiçbir yerde görünmez, yapısal veride de yayınlanmaz;
//   ziyaretçi yalnızca teklif ister (WhatsApp / form).
// - Satış modu: fiyatlar ve kampanyalar eskisi gibi görünür.
// Veritabanındaki fiyatlara dokunulmaz; sadece gösterim değişir. Geri dönüş tek tıktır.
// site_settings "sales" → { selling: true } ise satış modu. Kayıt yoksa ya da okunamazsa talep modu.

async function getSellingRaw(): Promise<boolean> {
  if (!supabaseConfigured()) return false;
  try {
    const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data } = await db.from("site_settings").select("value").eq("key", "sales").maybeSingle();
    return (data?.value as { selling?: boolean } | null)?.selling === true;
  } catch {
    return false;
  }
}

// Önbellekli (60 sn, "icerik" etiketi): Ayarlar'dan kaydedince hemen yenilenir.
export const getSelling = cached(getSellingRaw, "sales:selling");
export const readSellingNow = getSellingRaw;

// Talep modunda yatın fiyat ve kampanya bilgisi silinir: "Fiyat sorunuz" görünümü kullanılır, sayılar sayfaya hiç gitmez.
export function hidePrices(b: Boat): Boat {
  return { ...b, showPrice: false, priceDaily: null, priceWeekly: null, monthly: {}, weekly: {}, offer: null };
}
