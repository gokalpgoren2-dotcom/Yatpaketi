import { requireAdmin } from "@/lib/admin";
import { Notice, SubmitButton } from "@/components/admin/FormBits";
import { formatPhone, normalizePhone } from "@/lib/phone";
import { removeInstagram, saveContact, saveGate, saveInstagram, saveSales, testNotifyMail, testRequestMail } from "./actions";
import { igStatus } from "@/lib/instagram";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const input = "w-full rounded-xl border border-navy/15 bg-white px-3 py-3 text-base outline-none focus:border-turquoise focus:ring-2 focus:ring-turquoise/30";
const lab = "mb-1 block text-xs font-semibold uppercase tracking-wide text-navy/60";

export default async function Settings({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string; t?: string; mail?: string }> }) {
  const { error, saved, t, mail } = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("value").eq("key", "contact").maybeSingle();
  const v = (data?.value ?? {}) as { phone?: string; whatsapp?: string; email?: string; instagram?: string; tiktok?: string; linkedin?: string };
  const ig = await igStatus();
  const g = await supabase.from("site_settings").select("value").eq("key", "gate").maybeSingle();
  const closed = !!(g.data?.value as { closed?: boolean } | null)?.closed;
  const gp = await supabase.from("private_settings").select("value").eq("key", "gate").maybeSingle();
  const hasPw = !!(gp.data?.value as { password?: string } | null)?.password;
  const sm = await supabase.from("site_settings").select("value").eq("key", "sales").maybeSingle();
  const selling = (sm.data?.value as { selling?: boolean } | null)?.selling === true;
  const pt = await supabase.from("private_settings").select("key").limit(1);
  const igTable = !pt.error;
  return (
    <>
      <h1 className="font-display text-3xl">Ayarlar</h1>
      <p className="mt-1 text-sm text-navy/60">Bu bilgiler sitede herkese açık görünür. Paylaşmak istemediğinizi boş bırakın.</p>
      {saved && <Notice key={"s" + t} kind="ok" text="Kaydedildi." />}
      {error && <Notice key={"e" + t} kind="error" text={error} />}
      <form action={saveGate} className={`mt-6 space-y-4 rounded-2xl p-5 shadow-sm ${closed ? "bg-amber-50 ring-1 ring-amber-300" : "bg-white"}`}>
        <h2 className="font-semibold">Kapalı mod {closed && <span className="ml-2 rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">Site şu an kapalı</span>}</h2>
        <p className="-mt-2 text-sm text-navy/60">Açıkken ziyaretçiler yalnızca &quot;Çok yakında&quot; sayfasını görür ve site Google&apos;da listelenmez. Yönetime giriş yaptığınız cihazlarda site normal görünür.</p>
        <label className="flex items-center gap-3 text-base font-medium">
          <input type="checkbox" name="closed" defaultChecked={closed} className="h-5 w-5 accent-turquoise" />
          Site ziyaretçilere kapalı
        </label>
        <div>
          <label htmlFor="gate_password" className={lab}>Ekip şifresi {hasPw ? "(kayıtlı, değiştirmek için yazın)" : "(isteğe bağlı)"}</label>
          <input id="gate_password" name="gate_password" type="text" autoComplete="off" placeholder={hasPw ? "••••••" : "En az 6 karakter"} className={input} />
          <p className="mt-1 text-xs text-navy/50">Yönetime girmeden siteyi görmesini istediğiniz kişilere verin. &quot;Çok yakında&quot; sayfasının altındaki &quot;Ekip girişi&quot;ne yazılır.</p>
        </div>
        <SubmitButton>Kaydet</SubmitButton>
      </form>
      <form action={saveSales} className={`mt-6 space-y-4 rounded-2xl p-5 shadow-sm ${selling ? "bg-white" : "bg-sky-50 ring-1 ring-sky-200"}`}>
        <h2 className="font-semibold">Fiyat ve rezervasyon <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold text-white ${selling ? "bg-emerald-600" : "bg-sky-600"}`}>{selling ? "Satış modu açık" : "Talep modu açık"}</span></h2>
        <p className="-mt-2 text-sm text-navy/60">Talep modunda sitede fiyat, indirim ve kampanya görünmez; ziyaretçiler yalnızca teklif ister (WhatsApp ya da form). Girdiğiniz fiyatlar silinmez, satış moduna geçince hepsi geri gelir. Sayfalar ve Google kayıtları iki modda da aynı kalır.</p>
        <label className="flex items-start gap-3 text-base">
          <input type="radio" name="mode" value="talep" defaultChecked={!selling} className="mt-1 h-5 w-5 accent-turquoise" />
          <span><b>Talep modu</b><span className="block text-sm text-navy/60">Fiyatlar gizli, &quot;Teklif iste&quot; görünür. &quot;Rezervasyonlar yakında açılacaktır&quot; notu çıkar.</span></span>
        </label>
        <label className="flex items-start gap-3 text-base">
          <input type="radio" name="mode" value="satis" defaultChecked={selling} className="mt-1 h-5 w-5 accent-turquoise" />
          <span><b>Satış modu</b><span className="block text-sm text-navy/60">Fiyatlar, fiyat tablosu, indirimler ve kampanyalar görünür.</span></span>
        </label>
        <SubmitButton>Kaydet</SubmitButton>
      </form>
      <form action={saveContact} className="mt-6 space-y-4 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="font-semibold">İletişim bilgileri</h2>
        <div>
          <label htmlFor="phone" className={lab}>Telefon</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" defaultValue={formatPhone(normalizePhone(v.phone ?? ""))} placeholder="0541 681 23 14" className={input} />
        </div>
        <div>
          <label htmlFor="whatsapp" className={lab}>WhatsApp numarası</label>
          <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" defaultValue={formatPhone(normalizePhone(v.whatsapp ?? ""))} placeholder="0541 681 23 14" className={input} />
          <p className="mt-1 text-xs text-navy/50">Doluysa yat sayfalarında ve ana sayfada WhatsApp düğmesi görünür. Başında 0 ile veya ülke koduyla yazabilirsiniz.</p>
        </div>
        <div>
          <label htmlFor="email" className={lab}>E-posta</label>
          <input id="email" name="email" type="email" defaultValue={!v.email || /gokalpgoren/i.test(v.email) ? "info@yatpaketi.com" : v.email} placeholder="info@yatpaketi.com" className={input} />
        </div>
        <h2 className="pt-3 font-semibold">Sosyal medya</h2>
        <p className="-mt-2 text-xs text-navy/50">Kullanıcı adını (ör. yatpaketi) ya da sayfanın tam adresini yazabilirsiniz. Boş bırakılan sitede görünmez. Sitenin alt kısmında ve İletişim sayfasında çıkar.</p>
        <div>
          <label htmlFor="instagram" className={lab}>Instagram</label>
          <input id="instagram" name="instagram" defaultValue={v.instagram ?? "https://www.instagram.com/yatpaketi/"} placeholder="yatpaketi" className={input} />
        </div>
        <div>
          <label htmlFor="tiktok" className={lab}>TikTok</label>
          <input id="tiktok" name="tiktok" defaultValue={v.tiktok ?? "https://www.tiktok.com/@yatpaketi"} placeholder="yatpaketi" className={input} />
        </div>
        <div>
          <label htmlFor="linkedin" className={lab}>LinkedIn</label>
          <input id="linkedin" name="linkedin" defaultValue={v.linkedin ?? "https://www.linkedin.com/company/yatpaketi/"} placeholder="https://www.linkedin.com/company/yatpaketi/" className={input} />
        </div>
        <SubmitButton>Kaydet</SubmitButton>
      </form>
      <div id="instagram" className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Instagram</h2>
        <p className="mt-1 text-sm text-navy/60">Bağlanınca ana sayfada güncel story&apos;leriniz (yayındayken) ve son paylaşımlarınız görünür. Anahtar gizli saklanır ve site tarafından kendiliğinden yenilenir.</p>
        {!igTable && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Önce Supabase&apos;de <b>supabase/instagram.sql</b> dosyasını bir kez çalıştırın.</p>}
        {ig.connected ? (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
            <span className="font-semibold">Bağlı{ig.username ? `: @${ig.username}` : ""}</span>
            {ig.refreshedAt && <span className="text-emerald-800/80">Son yenileme: {new Date(ig.refreshedAt).toLocaleDateString("tr-TR")}</span>}
            {ig.source === "db" && <form action={removeInstagram} className="ml-auto"><button type="submit" className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600">Bağlantıyı kaldır</button></form>}
          </div>
        ) : (
          <p className="mt-3 rounded-xl bg-mist p-3 text-sm text-navy/70">Bağlı değil.</p>
        )}
        <form action={saveInstagram} className="mt-4 space-y-3">
          <div>
            <label htmlFor="ig_token" className={lab}>{ig.connected ? "Yeni erişim anahtarı (değiştirmek için)" : "Instagram erişim anahtarı"}</label>
            <input id="ig_token" name="ig_token" type="password" autoComplete="off" placeholder="EAA… ya da IGAA… ile başlayan uzun anahtar" className={input} />
          </div>
          <div>
            <label htmlFor="ig_id" className={lab}>Instagram hesap kimliği (ID) — isteğe bağlı</label>
            <input id="ig_id" name="ig_id" inputMode="numeric" autoComplete="off" placeholder="Örn. 17841400000000000" className={input} />
            <p className="mt-1 text-xs text-navy/55">Meta geliştirici sayfasında, &quot;Generate access tokens&quot; bölümünde hesap adının altında yazan uzun sayı. Anahtar tek başına kabul edilmezse bunu da girin.</p>
          </div>
          <SubmitButton>Instagram&apos;ı bağla</SubmitButton>
        </form>
      </div>
      <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Bildirim e-postası</h2>
        <p className="mt-1 text-sm text-navy/60">Yeni talep bildirimleri bu sistemle gelir. Çalışıp çalışmadığını buradan deneyin, hata varsa nedenini gösterir.</p>
        {mail && <p role="status" className="mt-3 rounded-xl bg-mist p-3 text-sm">{mail}</p>}
        <form action={testNotifyMail} className="mt-3"><SubmitButton>Test e-postası gönder</SubmitButton></form>
        <form action={testRequestMail} className="mt-3"><SubmitButton>Örnek talep e-postası gönder</SubmitButton></form>
      </div>
    </>
  );
}
