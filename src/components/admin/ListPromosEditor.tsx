"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { publicImageUrl } from "@/lib/supabase/config";
import { shrink } from "@/lib/shrink";
import { refreshSite } from "@/app/admin/(panel)/icerik/actions";

type Kind = "wa" | "offer" | "tur360" | "compare";
type Value = { tiles: Partial<Record<Kind, string>> };

const KINDS: { key: Kind; title: string; note: string }[] = [
  { key: "wa", title: "“Size uygun yatı biz bulalım” kartı", note: "5. yattan sonra çıkar. Tıklayınca WhatsApp hazır mesajla açılır." },
  { key: "offer", title: "İndirimli yatlar kartı", note: "10. yattan sonra çıkar (kampanyalı yat varken). Tıklayınca indirimli yatlar listelenir." },
  { key: "tur360", title: "360° tur kartı", note: "15. yattan sonra çıkar. Tıklayınca 360° turu olan yatlar listelenir." },
  { key: "compare", title: "Karşılaştırma kartı", note: "20. yattan sonra çıkar. Tıklayınca yat karşılaştırma sayfası açılır." },
];

// Yat listesinin arasındaki tanıtım kartları: görsel yüklenirse sitenin hazır tasarımı yerine o görsel gösterilir.
export function ListPromosEditor({ initial }: { initial: Value }) {
  const supabase = createClient();
  const [val, setVal] = useState<Value>({ tiles: { ...(initial.tiles ?? {}) } });
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const refs = useRef<Record<string, HTMLInputElement | null>>({});

  async function save(next: Value) {
    const { error } = await supabase.from("site_settings").upsert({ key: "list_promos", value: next, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    await refreshSite();
  }

  async function upload(kind: Kind) {
    const f = refs.current[kind]?.files?.[0];
    if (!f) { setMsg({ ok: false, text: "Önce görseli seçin." }); return; }
    if (!f.type.startsWith("image/")) { setMsg({ ok: false, text: "Yalnızca görsel (JPG, PNG, WebP) yükleyebilirsiniz." }); return; }
    setBusy(kind); setMsg(null);
    try {
      const blob = await shrink(f);
      const path = `site/liste-kart-${kind}-${Date.now()}.jpg`;
      const up = await supabase.storage.from("media").upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
      if (up.error) throw new Error(up.error.message);
      const old = val.tiles[kind];
      const next: Value = { tiles: { ...val.tiles, [kind]: path } };
      await save(next);
      if (old) await supabase.storage.from("media").remove([old]).catch(() => undefined);
      setVal(next);
      if (refs.current[kind]) refs.current[kind]!.value = "";
      setMsg({ ok: true, text: "Görsel yüklendi. Bir dakika içinde yat listesinde görünür." });
    } catch (e) {
      setMsg({ ok: false, text: "Yüklenemedi: " + (e as Error).message });
    }
    setBusy(null);
  }

  async function remove(kind: Kind) {
    const old = val.tiles[kind];
    if (!old || !confirm("Bu görsel kaldırılsın mı? Yerine sitenin hazır tasarımı görünür.")) return;
    setBusy(kind); setMsg(null);
    try {
      const tiles = { ...val.tiles };
      delete tiles[kind];
      const next: Value = { tiles };
      await save(next);
      await supabase.storage.from("media").remove([old]).catch(() => undefined);
      setVal(next);
      setMsg({ ok: true, text: "Görsel kaldırıldı; hazır tasarım gösteriliyor." });
    } catch (e) {
      setMsg({ ok: false, text: "Kaldırılamadı: " + (e as Error).message });
    }
    setBusy(null);
  }

  return (
    <section className="space-y-5 rounded-2xl bg-white p-5 shadow-sm">
      <div>
        <h2 className="font-semibold">Yat listesi arasındaki kartlar</h2>
        <p className="mt-1 text-sm text-navy/60">Yatlar sayfasında her 5 yattan sonra, yat kartı boyutunda bir tanıtım kartı çıkar. Görsel yüklemezseniz sitenin hazır tasarımı görünür. Görsel ölçüsü 900 × 1200 px (dikey). Telefonda da bilgisayarda da aynı görsel kullanılır; kenarlar biraz kırpılabileceği için yazıyı ortaya yakın tutun.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KINDS.map((k) => {
          const path = val.tiles[k.key];
          return (
            <div key={k.key} className="space-y-2 rounded-xl border border-navy/10 p-4">
              <h3 className="text-sm font-semibold">{k.title}</h3>
              <p className="text-xs text-navy/55">{k.note}</p>
              {path ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={publicImageUrl(path) ?? ""} alt="" className="aspect-[3/4] w-full rounded-xl object-cover ring-1 ring-navy/10" />
              ) : (
                <div className="flex aspect-[3/4] w-full items-center justify-center rounded-xl bg-mist text-xs text-navy/50 ring-1 ring-navy/10">Hazır tasarım kullanılıyor</div>
              )}
              <input ref={(el) => { refs.current[k.key] = el; }} type="file" accept="image/jpeg,image/png,image/webp" className="max-w-full text-xs" />
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => upload(k.key)} disabled={busy !== null} className="rounded-xl bg-turquoise px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{busy === k.key ? "Yükleniyor…" : "Yükle"}</button>
                {path && <button type="button" onClick={() => remove(k.key)} disabled={busy !== null} className="text-sm font-semibold text-red-600">Kaldır</button>}
              </div>
            </div>
          );
        })}
      </div>
      {msg && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
    </section>
  );
}
