"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { publicImageUrl } from "@/lib/supabase/config";
import { shrink } from "@/lib/shrink";
import { refreshSite } from "@/app/admin/(panel)/icerik/actions";

type Size = "desktop" | "mobile";
type Kind = "wa" | "offer";
type Value = Record<Kind, Partial<Record<Size, string>>>;

const KINDS: { key: Kind; title: string; note: string }[] = [
  { key: "wa", title: "“Size uygun yatı biz bulalım” kutusu", note: "Tıklayınca WhatsApp hazır mesajla açılır." },
  { key: "offer", title: "İndirimli yatlar kutusu", note: "Tıklayınca indirimli yatlar listelenir. Yalnızca kampanyalı yat varken görünür." },
];
const SIZES: { key: Size; title: string; px: string; aspect: string }[] = [
  { key: "mobile", title: "Telefon", px: "700 × 360 px", aspect: "aspect-[350/180] max-w-[350px]" },
  { key: "desktop", title: "Bilgisayar", px: "2432 × 360 px", aspect: "aspect-[1216/180]" },
];

// Yat listesinin arasındaki kutular: görsel yüklenirse sitenin hazır tasarımı yerine o görsel gösterilir.
export function ListPromosEditor({ initial }: { initial: Value }) {
  const supabase = createClient();
  const [val, setVal] = useState<Value>(initial);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const refs = useRef<Record<string, HTMLInputElement | null>>({});

  async function save(next: Value) {
    const { error } = await supabase.from("site_settings").upsert({ key: "list_promos", value: next, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    await refreshSite();
  }

  async function upload(kind: Kind, size: Size) {
    const id = `${kind}-${size}`;
    const f = refs.current[id]?.files?.[0];
    if (!f) { setMsg({ ok: false, text: "Önce görseli seçin." }); return; }
    if (!f.type.startsWith("image/")) { setMsg({ ok: false, text: "Yalnızca görsel (JPG, PNG, WebP) yükleyebilirsiniz." }); return; }
    setBusy(id); setMsg(null);
    try {
      const blob = await shrink(f);
      const path = `site/liste-kutu-${kind}-${size}-${Date.now()}.jpg`;
      const up = await supabase.storage.from("media").upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
      if (up.error) throw new Error(up.error.message);
      const old = val[kind]?.[size];
      const next: Value = { ...val, [kind]: { ...val[kind], [size]: path } };
      await save(next);
      if (old) await supabase.storage.from("media").remove([old]).catch(() => undefined);
      setVal(next);
      if (refs.current[id]) refs.current[id]!.value = "";
      setMsg({ ok: true, text: "Görsel yüklendi. Bir dakika içinde yat listesinde görünür." });
    } catch (e) {
      setMsg({ ok: false, text: "Yüklenemedi: " + (e as Error).message });
    }
    setBusy(null);
  }

  async function remove(kind: Kind, size: Size) {
    const old = val[kind]?.[size];
    if (!old || !confirm("Bu görsel kaldırılsın mı? Yerine sitenin hazır tasarımı görünür.")) return;
    setBusy(`${kind}-${size}`); setMsg(null);
    try {
      const rest = { ...val[kind] };
      delete rest[size];
      const next: Value = { ...val, [kind]: rest };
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
        <h2 className="font-semibold">Yat listesi arasındaki kutular</h2>
        <p className="mt-1 text-sm text-navy/60">Yatlar sayfasında her 6 yatta bir liste genişliğinde bir kutu çıkar. Görsel yüklemezseniz sitenin hazır tasarımı görünür. Telefon ve bilgisayar için ayrı görsel yükleyin; yazıyı görselin ortasına yakın ve büyük tutun, çünkü tablet gibi ara ekranlarda görsel oranı korunarak küçülür.</p>
      </div>
      {KINDS.map((k) => (
        <div key={k.key} className="rounded-xl border border-navy/10 p-4">
          <h3 className="font-semibold">{k.title}</h3>
          <p className="text-xs text-navy/55">{k.note}</p>
          <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_2fr]">
            {SIZES.map((sz) => {
              const id = `${k.key}-${sz.key}`;
              const path = val[k.key]?.[sz.key];
              return (
                <div key={sz.key} className="space-y-2">
                  <p className="text-sm font-semibold">{sz.title} <span className="font-normal text-navy/55">· {sz.px}</span></p>
                  {path ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={publicImageUrl(path) ?? ""} alt="" className={`${sz.aspect} w-full rounded-xl object-cover ring-1 ring-navy/10`} />
                  ) : (
                    <div className={`${sz.aspect} flex w-full items-center justify-center rounded-xl bg-mist text-xs text-navy/50 ring-1 ring-navy/10`}>Hazır tasarım kullanılıyor</div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <input ref={(el) => { refs.current[id] = el; }} type="file" accept="image/jpeg,image/png,image/webp" className="max-w-full text-sm" />
                    <button type="button" onClick={() => upload(k.key, sz.key)} disabled={busy !== null} className="rounded-xl bg-turquoise px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{busy === id ? "Yükleniyor…" : "Yükle"}</button>
                    {path && <button type="button" onClick={() => remove(k.key, sz.key)} disabled={busy !== null} className="text-sm font-semibold text-red-600">Kaldır</button>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {msg && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
    </section>
  );
}
