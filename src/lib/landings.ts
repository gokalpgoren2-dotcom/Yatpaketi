// Arama kelimesine göre açılan tanıtım sayfaları (ör. /gocek-gulet-kiralama). src/app/[slug]/page.tsx bu listeye bakar.
// Kural: görünen metinde (h1, giriş, bölümler, sorular, bağlantı yazıları) "tekne" değil "yat" yazılır;
// "tekne" yalnızca Google başlık (title) ve açıklamasında (description) geçer. Fiyat yazılmaz (talep modu), vaat verilmez.
import type { Boat } from "./data";

export type BoatPick = {
  title: string; all?: string;
  ports?: string[]; types?: string[]; minGuests?: number; maxGuests?: number; captained?: boolean;
  sort?: "guests-desc" | "guests-asc" | "length-asc" | "length-desc"; limit?: number;
};
export type Landing = {
  slug: string; title: string; description: string;
  eyebrow: string; h1: string; lead: string; waText?: string; crumb?: [string, string];
  sections: { h: string; p?: string[]; items?: [string, string][] }[];
  boats?: BoatPick; faq?: [string, string][]; links: [string, string][];
};

export function pickBoats(list: Boat[], f: BoatPick): Boat[] {
  let r = list.filter((b) => {
    const type = b.cat ?? b.type;
    if (f.ports && !f.ports.some((p) => b.destinations.includes(p))) return false;
    if (f.types && !f.types.includes(type)) return false;
    if (f.minGuests && b.guests < f.minGuests) return false;
    if (f.maxGuests && b.guests > f.maxGuests) return false;
    if (f.captained && !b.captained) return false;
    return true;
  });
  // Liman listesinde ilk liman öncelikli (ör. Bozburun, sonra yakınındaki Marmaris)
  if (f.ports && f.ports.length > 1) r = [...r].sort((a, b) => Number(!a.destinations.includes(f.ports![0])) - Number(!b.destinations.includes(f.ports![0])));
  const by: Record<string, (a: Boat, b: Boat) => number> = {
    "guests-desc": (a, b) => b.guests - a.guests, "guests-asc": (a, b) => a.guests - b.guests,
    "length-asc": (a, b) => a.length - b.length, "length-desc": (a, b) => b.length - a.length,
  };
  if (f.sort) r = [...r].sort(by[f.sort]);
  return r.slice(0, f.limit ?? 9);
}

const SEASON = "Sezon Nisan'dan Kasım'a kadar sürer. Nisan, Mayıs, Ekim ve Kasım düşük sezon, Haziran ve Eylül orta sezon, Temmuz ve Ağustos yüksek sezondur.";
const MIN = "Yatlar çoğunlukla en az 3 gece kiralanır; büyük guletlerde yüksek sezonda bu süre 7 geceye çıkabilir. Her yatın sayfasında en az kiralama süresi yazar.";
const INCL = "Kaptan ve mürettebat çoğu yatta fiyata dahildir. Yakıt, yemek (kumanya), liman giderleri ve KDV bazı yatlarda dahil, bazılarında ayrıca hesaplanır; teklifte hepsi tek tek yazar.";
const WHOLE = "Yatpaketi'nde yat bütün olarak kiralanır: kabinleri başka misafirlerle paylaşmazsınız, yat yalnızca sizin grubunuzundur.";

const L = (x: Landing) => x;

// ---- Liman + yat tipi ----
function portGulet(slug: string, port: string, portSlug: string, ports: string[], intro: string, extra: { h: string; p: string[] }, route: [string, string], faqPort: [string, string]): Landing {
  return L({
    slug, title: `${port} Gulet Kiralama | ${port} Gulet ve Tekne Tatili | Yatpaketi`,
    description: `${port} gulet kiralama: ${port} çıkışlı kabinli guletler, kabin ve misafir sayıları, rotalar. Haftalık ya da birkaç gecelik gulet ve tekne tatili için WhatsApp'tan teklif alın.`,
    eyebrow: `${port} · Gulet`, h1: `${port} gulet kiralama`, lead: intro, crumb: [`${port} yat kiralama`, `/limanlar/${portSlug}`],
    waText: `Merhaba, ${port} çıkışlı gulet kiralamak istiyorum. Tarih ve kişi sayısı: `,
    sections: [
      extra,
      { h: "Gulet kiralarken nelere bakılmalı?", p: [`Önce kişi sayınıza uygun kabin sayısını seçin; guletlerde kabinler genellikle iki kişiliktir. Sonra güverte genişliğine, klima ve jeneratörün gece de çalışıp çalışmadığına, su oyuncaklarına ve fiyata nelerin dahil olduğuna bakın. ${INCL}`] },
    ],
    boats: { title: `${port} çıkışlı guletler`, ports, types: ["Gulet"], sort: "guests-desc", all: `/tekne-tipleri/gulet` },
    faq: [
      faqPort,
      [`${port}'den gulet en az kaç gece kiralanır?`, MIN],
      ["Gulet kiralama fiyatına neler dahil?", INCL],
      ["Gulet tatili ne zaman yapılır?", SEASON],
    ],
    links: [[`${port} yat kiralama`, `/limanlar/${portSlug}`], route, ["Gulet kiralama", "/tekne-tipleri/gulet"], ["Haftalık yat kiralama", "/haftalik-tekne-kiralama"], ["Mavi tur", "/mavi-tur"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"]],
  });
}

const LIST: Landing[] = [
  portGulet("gocek-gulet-kiralama", "Göcek", "gocek", ["gocek"],
    "Göcek, korunaklı koyları ve 12 Adalar'ıyla gulet tatilinin en sevilen başlangıç noktasıdır. Kabinli bir guletle koy koy dolaşır, geceyi sakin bir koyda geçirirsiniz.",
    { h: "Göcek'ten gulet ile nereye gidilir?", p: ["Yassıca Adaları, Tersane Adası, Bedri Rahmi Koyu, Hamam Koyu ve Boynuzbükü, Göcek'ten kısa seyirlerle ulaşılan klasik duraklardır. Koylar birbirine yakın olduğu için Göcek, kısa gulet tatilleri için de uygundur. Dalaman Havalimanı'na yakınlığı ulaşımı kolaylaştırır."] },
    ["Göcek Körfezi ve 12 Adalar rotası", "/rotalar/gocek-korfezi-12-adalar"],
    ["Göcek'ten gulet kiralamak neden tercih ediliyor?", "Koylar rüzgârdan korunaklı ve birbirine yakın olduğu için uzun seyirler yapmadan her gün başka bir koyda yüzebilirsiniz. Dalaman Havalimanı da Göcek'e yakındır."]),
  portGulet("fethiye-gulet-kiralama", "Fethiye", "fethiye", ["fethiye"],
    "Fethiye çıkışlı gulet kiralamada rota Ölüdeniz, Kelebekler Vadisi, Gemiler Adası ve Göcek koylarına uzanır. Daha uzun bir mavi yolculukta Kaş ve Kekova'ya kadar gidilebilir.",
    { h: "Fethiye'den gulet ile nereye gidilir?", p: ["Kısa rotalarda Fethiye Körfezi'nin adaları, Ölüdeniz ve Kelebekler Vadisi; haftalık rotalarda Kaş, Kekova ya da batıda Ekincik ve Bozburun tercih edilir."] },
    ["Fethiye – Kekova rotası", "/rotalar/fethiye-kekova"],
    ["Fethiye'den gulet ile Kekova'ya gidilir mi?", "Evet. Fethiye – Kekova rotası haftalık bir gulet tatilinde sık yapılır; Kaş ve Meis de bu rotada uğranan yerlerdendir."]),
  portGulet("bodrum-gulet-kiralama", "Bodrum", "bodrum", ["bodrum"],
    "Bodrum, Gökova Körfezi'nin sakin koylarına, Datça Yarımadası'na ve Yunan adalarına açılan gulet tatillerinin çıkış noktasıdır. Geleneksel Bodrum guletleri kalabalık gruplar için geniş güverte sunar.",
    { h: "Bodrum'dan gulet ile nereye gidilir?", p: ["Orak Adası, Karaada, Çökertme, İngiliz Limanı ve Sedir Adası Gökova rotalarının klasikleridir. Daha uzun rotalarda Knidos ve Datça'ya, pasaport işlemleriyle Kos ve Rodos'a gidilebilir."] },
    ["Bodrum – Gökova rotası", "/rotalar/bodrum-gokova-korfezi-rotasi"],
    ["Bodrum'dan gulet ile Yunan adalarına gidilir mi?", "Evet, Kos ve Rodos gibi adalara gidilebilir. Çıkış ve giriş işlemleri yapılır, misafirlerin pasaportu gerekir ve vize durumu vatandaşlığa göre değişir."]),
  portGulet("marmaris-gulet-kiralama", "Marmaris", "marmaris", ["marmaris"],
    "Marmaris, Hisarönü ve Orhaniye koylarına, Selimiye ve Bozburun'a, Ekincik üzerinden Dalyan'a uzanan gulet rotalarının çıkış noktasıdır.",
    { h: "Marmaris'ten gulet ile nereye gidilir?", p: ["Kumlubük, Turunç, Orhaniye'deki Kız Kumu, Selimiye ve Bozburun kısa rotaların; Datça, Knidos ve Ekincik uzun rotaların duraklarıdır."] },
    ["Marmaris – Hisarönü rotası", "/rotalar/marmaris-hisaronu-korfezi"],
    ["Marmaris'e nasıl ulaşılır?", "En yakın havalimanı Dalaman'dır. Yatın kalkış yeri ve buluşma saati teklifte ve yolculuk öncesinde size bildirilir."]),
  portGulet("bozburun-gulet-kiralama", "Bozburun", "bozburun", ["bozburun", "marmaris"],
    "Bozburun, gulet ustalarının köyü olarak bilinir. Sakin limanından kalkan guletlerle Söğüt, Selimiye ve Bozukkale gibi kalabalıktan uzak koylara gidilir.",
    { h: "Bozburun'dan gulet ile nereye gidilir?", p: ["Selimiye, Söğüt, Orhaniye, Bozukkale, Serçe Limanı ve Sömbeki Koyu çevredeki en sevilen duraklardır. Rota Datça'ya ve Bodrum'a kadar uzatılabilir. Bozburun'dan kalkan yat sayısı az olduğu için aşağıda yakınındaki Marmaris'ten kalkan guletler de yer alır."] },
    ["Bozburun – Hisarönü rotası", "/rotalar/bozburun-hisaronu-korfezi"],
    ["Bozburun'da gulet tatili kimler için uygun?", "Yavaş bir tempoda seyretmek, kalabalıktan uzak koylarda yüzmek ve köy lokantalarında akşam yemeği yemek isteyenler için uygundur."]),
  L({
    slug: "fethiye-motoryat-kiralama", title: "Fethiye Motoryat Kiralama | Fethiye Tekne ve Yat Kiralama | Yatpaketi",
    description: "Fethiye motoryat kiralama: Fethiye çıkışlı kaptanlı motoryatlar ile Ölüdeniz, Göcek koyları ve Kekova'ya hızlı ve konforlu bir tekne tatili. WhatsApp'tan teklif alın.",
    eyebrow: "Fethiye · Motoryat", h1: "Fethiye motoryat kiralama", crumb: ["Fethiye yat kiralama", "/limanlar/fethiye"],
    lead: "Motoryatlar hızlıdır; Fethiye'den aynı sürede daha çok koy görmek ya da Kekova gibi uzak duraklara gitmek isteyenler için uygundur.",
    waText: "Merhaba, Fethiye çıkışlı motoryat kiralamak istiyorum. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Motoryat mı gulet mi?", p: ["Motoryat daha hızlıdır ve daha az kişiyle daha özel bir tatil sunar; gulet daha geniş güverteli ve yavaş tempoludur. Motoryatlarda yakıt kullanımı seyir süresine göre değiştiği için yakıtın fiyata dahil olup olmadığı önemlidir; bu bilgi teklifte yazar."] },
    ],
    boats: { title: "Fethiye çıkışlı motoryatlar", ports: ["fethiye"], types: ["Motoryat"], sort: "length-desc", all: "/tekne-tipleri/motoryat" },
    faq: [["Fethiye'den motoryat ile Kekova'ya gidilir mi?", "Evet. Motoryatlar hızlı olduğu için Kaş ve Kekova'ya daha kısa sürede ulaşılır; rota tarihinize ve gece sayınıza göre planlanır."], ["Motoryat en az kaç gece kiralanır?", MIN], ["Fiyata neler dahil?", INCL]],
    links: [["Fethiye yat kiralama", "/limanlar/fethiye"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Fethiye koyları", "/fethiye-koylari"], ["Gulet mi motoryat mı?", "/gulet-mi-motoryat-mi"], ["Motoryat kiralama", "/tekne-tipleri/motoryat"]],
  }),
  L({
    slug: "bodrum-motoryat-kiralama", title: "Bodrum Motoryat Kiralama | Bodrum Tekne ve Lüks Yat Kiralama | Yatpaketi",
    description: "Bodrum motoryat kiralama: Bodrum çıkışlı motoryat ve lüks yatlarla Gökova, Datça ve Yunan adalarına tekne tatili. Kaptanlı yatlar, WhatsApp'tan teklif.",
    eyebrow: "Bodrum · Motoryat", h1: "Bodrum motoryat kiralama", crumb: ["Bodrum yat kiralama", "/limanlar/bodrum"],
    lead: "Bodrum'dan motoryatla Gökova koylarına, Datça'ya ya da pasaport işlemleriyle Kos ve Rodos'a hızlıca ulaşabilirsiniz.",
    waText: "Merhaba, Bodrum çıkışlı motoryat kiralamak istiyorum. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Bodrum'da motoryat kimler için uygun?", p: ["Kısa sürede çok yer görmek isteyen küçük gruplar, çiftler ve aileler için uygundur. Bodrum'dan kalkan motoryat sayısı az olduğu için aşağıda Bodrum çıkışlı lüks yatlar da yer alır."] },
    ],
    boats: { title: "Bodrum çıkışlı motoryat ve lüks yatlar", ports: ["bodrum"], types: ["Motoryat", "Lüks Yat"], sort: "length-desc", all: "/limanlar/bodrum" },
    faq: [["Bodrum'dan motoryat ile Yunan adalarına gidilir mi?", "Evet. Çıkış ve giriş işlemleri yapılır; misafirlerin pasaportu gerekir ve vize durumu vatandaşlığa göre değişir."], ["Motoryat en az kaç gece kiralanır?", MIN]],
    links: [["Bodrum yat kiralama", "/limanlar/bodrum"], ["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"], ["Bodrum koyları", "/bodrum-koylari"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"], ["Rodos, Kos ve Simi yat turu", "/rodos-kos-simi-yat-turu"]],
  }),

  // ---- Tatil türü ----
  L({
    slug: "haftalik-tekne-kiralama", title: "Haftalık Tekne Kiralama ve Yat Charter | Göcek, Fethiye, Bodrum, Marmaris | Yatpaketi",
    description: "Haftalık tekne kiralama ve yat charter: Göcek, Fethiye, Marmaris ve Bodrum çıkışlı 7 gecelik gulet ve yat kiralama, haftalık rotalar ve teklif. 1 haftalık tekne kiralama için yazın.",
    eyebrow: "Haftalık kiralama", h1: "Haftalık yat kiralama ve yat charter",
    lead: "Bir hafta, mavi yolculuğun klasik süresidir. 7 gecelik bir yat charter ile bir körfezi acele etmeden dolaşır, her gün başka bir koyda uyanırsınız.",
    waText: "Merhaba, 1 haftalık yat kiralamak istiyorum. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Haftalık kiralama nasıl işler?", p: [`${WHOLE} Yat kaptan ve mürettebatıyla gelir; rota sizin isteğinize ve hava durumuna göre kaptanla birlikte belirlenir. Bazı yatlarda haftalık kiralama için günlük fiyatın 7 katından daha uygun bir fiyat vardır; teklif isterken gece sayınızı yazmanız yeterli.`] },
      { h: "Hangi limandan başlamalı?", items: [["Göcek", "Korunaklı koylar ve 12 Adalar; ilk kez mavi tura çıkanlar için rahat bir başlangıç."], ["Fethiye", "Ölüdeniz ve Kelebekler Vadisi; bir haftada Kaş ve Kekova'ya kadar gidilebilir."], ["Marmaris ve Bozburun", "Hisarönü Körfezi, Selimiye ve Datça Yarımadası'nın sakin koyları."], ["Bodrum", "Gökova Körfezi ve pasaport işlemleriyle Yunan adaları."]] },
    ],
    boats: { title: "Haftalık kiralamaya uygun guletler ve yatlar", sort: "guests-desc", all: "/tekneler" },
    faq: [["Haftalık yat kiralama hangi gün başlar?", "Başlangıç günü yata ve sezona göre değişir. Tarihinizi yazın, o tarihte müsait yatları size iletelim."], ["Haftalık kiralamaya neler dahil?", INCL], ["Haftalık yat kiralama ne zaman daha uygun olur?", `${SEASON} Fiyatlar düşük sezonda daha uygundur.`]],
    links: [["Klasik mavi tur rotaları", "/rotalar"], ["Göcek gulet kiralama", "/gocek-gulet-kiralama"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Marmaris gulet kiralama", "/marmaris-gulet-kiralama"], ["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"]],
  }),
  L({
    slug: "gunluk-yat-kiralama", title: "Günlük Yat ve Tekne Kiralama | Göcek, Fethiye, Bozburun | Yatpaketi",
    description: "Günlük yat kiralama ve günlük tekne kiralama talebi: Göcek, Fethiye ve Bozburun'da tarihinizi ve kişi sayınızı yazın, günlük verilebilecek uygun yat varsa size teklifle dönelim.",
    eyebrow: "Günlük kiralama", h1: "Günlük yat kiralama",
    lead: "Bir günlüğüne yat kiralamak mı istiyorsunuz? Tarihinizi ve kişi sayınızı yazın; o gün için uygun bir yat bulabilirsek size teklifle dönelim.",
    waText: "Merhaba, günlük yat kiralamak istiyorum. Tarih, liman ve kişi sayısı: ",
    sections: [
      { h: "Günlük kiralama hakkında bilmeniz gereken", p: ["Sitemizdeki yatların çoğu konaklamalı kiralanır ve en az 3 gece kiralanır. Günlük kiralama; yatın takvimine, sezona ve limana bağlıdır, bu yüzden her yat için mümkün olmayabilir. Talebinizi aldığımızda o tarihte günlük verilebilecek bir yat olup olmadığını kontrol edip size dürüstçe yazarız."] },
      { h: "Günlük kiralama için en uygun yerler", items: [["Göcek", "12 Adalar ve Yassıca Adaları kısa seyir mesafesindedir; bir günde birkaç koyda yüzülebilir."], ["Fethiye", "Ölüdeniz, Kelebekler Vadisi ve Fethiye Körfezi'nin adaları günlük bir gezi için uygundur."], ["Bozburun", "Selimiye, Söğüt ve çevresindeki sakin koylar."]] },
      { h: "Birkaç gece kalmayı düşünür müsünüz?", p: ["3 gecelik kısa bir yat tatili, günlük kiralamaya göre çok daha fazla seçenek sunar: geceyi koyda geçirir, güne yüzerek başlarsınız. Tarihiniz esnekse bunu da teklifte birlikte değerlendirebiliriz."] },
    ],
    boats: { title: "Göcek, Fethiye ve Bozburun çıkışlı yatlar", ports: ["gocek", "fethiye", "bozburun"], sort: "length-asc", all: "/tekneler" },
    faq: [["Günlük yat kiralanabilir mi?", "Bazı tarihlerde ve bazı yatlarda mümkündür. Yatların çoğu en az 3 gece kiralandığı için talebinizi alıp o gün için uygun bir yat olup olmadığını kontrol ediyoruz."], ["Günlük kiralamada neler dahil olur?", "Bu yata göre değişir. Kaptan ve mürettebat genellikle dahildir; yakıt, yemek ve içecek teklifte ayrıca yazar."]],
    links: [["Göcek yat kiralama", "/limanlar/gocek"], ["Fethiye yat kiralama", "/limanlar/fethiye"], ["Bozburun yat kiralama", "/limanlar/bozburun"], ["Göcek koyları", "/gocek-koylari"], ["Yatta doğum günü", "/yatta-dogum-gunu"]],
  }),
  L({
    slug: "kaptanli-tekne-kiralama", title: "Kaptanlı Tekne Kiralama | Kaptanlı Yat ve Gulet Kiralama | Yatpaketi",
    description: "Kaptanlı tekne kiralama: Göcek, Fethiye, Marmaris ve Bodrum'da kaptan ve mürettebatıyla kiralanan gulet ve yatlar. Tekne kullanmayı bilmeden mavi tur yapın.",
    eyebrow: "Kaptanlı kiralama", h1: "Kaptanlı yat kiralama",
    lead: "Yat kullanmayı bilmenize gerek yok. Kaptanlı kiralamada yatı kaptan yönetir, mürettebat sizinle ilgilenir; siz yalnızca tatilin tadını çıkarırsınız.",
    waText: "Merhaba, kaptanlı yat kiralamak istiyorum. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Kaptan ve mürettebat ne yapar?", p: ["Kaptan yatı güvenle yönetir, rotayı ve demirleme yerlerini hava durumuna göre seçer. Aşçı yemekleri hazırlar, tayfa güverte işleri ve misafirlerin ihtiyaçlarıyla ilgilenir. Mürettebatın kaç kişi olduğu yatın büyüklüğüne göre değişir ve her yatın sayfasında yazar."] },
      { h: "Kaptanlı kiralamada ücret", p: ["Kaptan ve mürettebat ücreti çoğu yatta kiralama fiyatına dahildir. Yemek, yakıt ve liman giderlerinin dahil olup olmadığı yata göre değişir ve teklifte yazar."] },
    ],
    boats: { title: "Kaptan ve mürettebatıyla kiralanan yatlar", captained: true, sort: "guests-desc", all: "/tekneler" },
    faq: [["Kaptana bahşiş vermek zorunlu mu?", "Zorunlu değildir; memnun kaldıysanız yolculuk sonunda mürettebata bahşiş bırakmak yaygın bir alışkanlıktır."], ["Rotayı ben belirleyebilir miyim?", "İsteğinizi kaptana iletirsiniz; kaptan güvenlik ve hava durumunu göz önünde tutarak rotayı sizinle birlikte planlar."], ["Fiyata neler dahil?", INCL]],
    links: [["Haftalık yat kiralama", "/haftalik-tekne-kiralama"], ["Güvenilir yat kiralama", "/guvenilir-yat-kiralama"], ["Kiralama süreci", "/kiralama-sureci"], ["Mavi tur", "/mavi-tur"]],
  }),
  L({
    slug: "ucuz-tekne-tatili", title: "Ucuz Tekne Tatili ve Ekonomik Tekne Kiralama | Uygun Fiyatlı Mavi Tur | Yatpaketi",
    description: "Ucuz tekne tatili ve ekonomik tekne kiralama için ipuçları: düşük sezon, erken rezervasyon, doğru yat boyu ve kişi başı maliyet. Uygun fiyatlı mavi tur için teklif alın.",
    eyebrow: "Uygun fiyatlı tatil", h1: "Uygun fiyatlı yat tatili",
    lead: "Yat tatili sanıldığı kadar pahalı olmak zorunda değil. Doğru ay, doğru yat ve doğru grup büyüklüğüyle kişi başı maliyet belirgin şekilde düşer.",
    waText: "Merhaba, uygun fiyatlı bir yat tatili arıyorum. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Yat tatilini daha ekonomik yapmanın yolları", items: [["Düşük sezonu seçin", "Nisan, Mayıs, Ekim ve Kasım'da fiyatlar Temmuz ve Ağustos'a göre daha uygundur; deniz de koylar da daha sakindir."], ["Erken planlayın", "Erken tarih verdiğinizde daha çok yat arasından seçim yaparsınız; bazı yatlarda erken rezervasyon indirimi olabilir."], ["Kişi sayısına uygun yat seçin", "Kabinleri dolduran bir grupla kiralanan gulette kişi başı maliyet düşer."], ["Kısa rota seçin", "Motoryatlarda yakıt maliyeti seyir süresine bağlıdır; birbirine yakın koylardan oluşan bir rota masrafı azaltır."], ["Dahil olanları karşılaştırın", "Ucuz görünen bir fiyat; yakıt, yemek ya da liman giderleri hariçse pahalıya gelebilir. Teklifleri aynı kalemlerle karşılaştırın."]] },
    ],
    boats: { title: "Kalabalık gruplara uygun guletler", types: ["Gulet"], minGuests: 10, sort: "guests-desc", all: "/tekne-tipleri/gulet" },
    faq: [["En uygun yat tatili hangi ayda yapılır?", `${SEASON} En uygun fiyatlar genellikle düşük sezondadır.`], ["Kabin kiralayarak daha ucuza gidilebilir mi?", WHOLE], ["Fiyata neler dahil?", INCL]],
    links: [["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Arkadaş grubuyla yat tatili", "/arkadas-grubu-yat-tatili"], ["Her şey dahil yat tatili", "/her-sey-dahil-tekne-tatili"], ["Mavi tur", "/mavi-tur"]],
  }),
  L({
    slug: "aile-ile-yat-tatili", title: "Aile Tatili için Tekne ve Yat Kiralama | Çocuklu Gulet Tatili | Yatpaketi",
    description: "Aile tatili için tekne ve yat kiralama: çocuklu ailelere uygun kabinli guletler, güvenlik, rota ve yemek düzeni. Göcek, Fethiye, Marmaris ve Bodrum'da aileyle deniz tatili.",
    eyebrow: "Aile tatili", h1: "Aileyle yat tatili",
    lead: "Yat, ailelerin birlikte vakit geçirmesi için iyi bir yerdir: her gün başka bir koyda yüzülür, yemekler güvertede birlikte yenir ve kalabalık bir otel yoktur.",
    waText: "Merhaba, aile tatili için yat kiralamak istiyorum. Tarih, kişi ve çocuk sayısı: ",
    sections: [
      { h: "Aileler için hangi yat?", p: ["Kabinli guletler ve geniş motoryatlar aileler için en rahat seçenektir. Kabin düzenine bakın: çift kişilik kabinlerin yanında tek yataklı (twin) kabinler çocuklar için kullanışlıdır. Sığ ve korunaklı koyları olan Göcek ve Fethiye, küçük çocuklu aileler için özellikle uygundur."] },
      { h: "Çocuklarla yat tatilinde güvenlik", p: ["Çocuk can yeleğinin yatta olup olmadığını ve çocuğunuzun bedenine uygunluğunu önceden sorun. Küçük çocuklar için güverte korkuluklarına güvenlik ağı isteyebilirsiniz. Alerji ve beslenme ihtiyaçlarını talep sırasında yazın, menü buna göre planlansın."] },
    ],
    boats: { title: "Ailelere uygun kabinli yatlar", minGuests: 6, types: ["Gulet", "Motoryat"], sort: "guests-asc", all: "/tekneler" },
    faq: [["Bebekle yat tatili yapılır mı?", "Yapılabilir. Yatın kabin düzenini, klimanın gece çalışıp çalışmadığını ve sessiz bir kabin olup olmadığını önceden sorun; rotayı kısa seyirlerle planlamak da işinizi kolaylaştırır."], ["Aile tatili için kaç gece uygun?", `Bir hafta en sık seçilen süredir. ${MIN}`], ["Fiyata neler dahil?", INCL]],
    links: [["Göcek gulet kiralama", "/gocek-gulet-kiralama"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Yat tatilinde yanınıza alınacaklar", "/yat-tatilinde-yaniniza-alinacaklar"], ["Mavi tur", "/mavi-tur"]],
  }),
  L({
    slug: "balayi-yat-tatili", title: "Balayı Tekne Tatili ve Balayı Yat Kiralama | Çiftlere Özel Yat | Yatpaketi",
    description: "Balayı tekne tatili ve balayı yat kiralama: çiftlere özel motoryat ve lüks yatlar, sakin koylar ve size özel rota. Göcek, Fethiye ve Bodrum'da balayı için teklif alın.",
    eyebrow: "Balayı", h1: "Balayında yat tatili",
    lead: "Kalabalıktan uzak koylar, yalnızca ikinize ait bir yat ve güvertede gün batımı. Balayı için yat kiralamada rota ve tempo tamamen size göre planlanır.",
    waText: "Merhaba, balayı için yat kiralamak istiyorum. Tarihler: ",
    sections: [
      { h: "Balayı için hangi yat?", p: [`Çiftler için küçük motoryatlar ve lüks yatlar en çok tercih edilen seçeneklerdir; daha geniş bir alan isteyenler küçük bir gulete de bakabilir. ${WHOLE}`] },
      { h: "Özel istekler", p: ["Pasta, çiçek ya da süsleme gibi isteklerinizi talep sırasında yazın; yatın imkânlarına göre mürettebata iletir ve size yazılı olarak bildiririz. Her yat her isteği karşılayamayabilir, bu yüzden önceden sormak en doğrusudur."] },
    ],
    boats: { title: "Çiftlere uygun yatlar", types: ["Motoryat", "Lüks Yat"], sort: "length-asc", all: "/tekneler" },
    faq: [["Balayı yat tatili ne zaman yapılır?", `${SEASON} Haziran ve Eylül hem deniz suyu sıcaklığı hem kalabalık açısından dengeli aylardır.`], ["Yatta başka misafir olur mu?", WHOLE]],
    links: [["Yatta evlilik teklifi", "/yatta-evlilik-teklifi"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"], ["Göcek koyları", "/gocek-koylari"], ["Özel yat kiralama", "/ozel-yat-kiralama"]],
  }),
  L({
    slug: "arkadas-grubu-yat-tatili", title: "Arkadaş Grubuyla Tekne Tatili | Grup Tatili için Gulet Kiralama | Yatpaketi",
    description: "Arkadaş grubu tekne tatili ve grup tatili: 10–20 kişilik kabinli guletler, kişi başı maliyet, rota ve su oyuncakları. Kalabalık gruplar için gulet kiralama teklifi alın.",
    eyebrow: "Grup tatili", h1: "Arkadaş grubuyla yat tatili",
    lead: "Kalabalık bir arkadaş grubu için en uygun yat gulettir. Geniş güverte, çok sayıda kabin ve birlikte yenen yemeklerle tatil, grubun kendi tatili olur.",
    waText: "Merhaba, arkadaş grubumuzla yat tatili yapmak istiyoruz. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Grup tatilinde dikkat edilecekler", items: [["Kabin sayısı", "Guletlerde kabinler genellikle iki kişiliktir; grubunuzun kişi sayısına göre kabin sayısını seçin."], ["Kişi başı maliyet", "Kabinleri dolduran bir grupla kiralanan yatta kişi başı maliyet düşer."], ["Su oyuncakları", "Kano, paddle board ya da jet ski gibi oyuncakların yatta olup olmadığına ve ücretli olup olmadığına bakın."], ["İçecekler", "Kendi içeceğinizi getirme kuralı yata göre değişir; önceden sorun."]] },
    ],
    boats: { title: "Kalabalık gruplara uygun guletler", types: ["Gulet"], minGuests: 10, sort: "guests-desc", all: "/tekne-tipleri/gulet" },
    faq: [["Kaç kişiyle gulet kiralanır?", "Guletlerin kapasitesi yata göre değişir; her yatın sayfasında misafir ve kabin sayısı yazar. Kalabalık gruplar için 10 kişi ve üzeri guletlere bakabilirsiniz."], ["Fiyata neler dahil?", INCL]],
    links: [["Ucuz yat tatili", "/ucuz-tekne-tatili"], ["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"], ["Göcek gulet kiralama", "/gocek-gulet-kiralama"], ["Gulet kiralama", "/tekne-tipleri/gulet"]],
  }),
  L({
    slug: "her-sey-dahil-tekne-tatili", title: "Her Şey Dahil Tekne Tatili | Yemekli Gulet ve Yat Kiralama | Yatpaketi",
    description: "Her şey dahil tekne tatili ne demek? Gulet ve yat kiralamada yemek (kumanya), yakıt, liman giderleri ve KDV'nin dahil olup olmadığı. Yemekli yat tatili için teklif alın.",
    eyebrow: "Dahil olanlar", h1: "Her şey dahil yat tatili",
    lead: "Yat kiralamada \"her şey dahil\" otellerdeki gibi tek bir paket değildir; neyin dahil olduğu yata göre değişir. Teklifte hepsi tek tek yazdığı için sürpriz masrafla karşılaşmazsınız.",
    waText: "Merhaba, yemekli (her şey dahil) bir yat tatili arıyorum. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Genellikle fiyata dahil olanlar", p: ["Yatın kendisi, kaptan ve mürettebat çoğu yatta fiyata dahildir. Kabin temizliği, nevresim ve havlular da genellikle dahildir."] },
      { h: "Yata göre değişenler", items: [["Yemek (kumanya)", "Bazı yatlarda yemekler fiyata dahildir, bazılarında yolculuktan önce verdiğiniz listeye göre ayrıca alınır ve belgeyle gösterilir."], ["Yakıt", "Özellikle motoryatlarda seyir süresine göre ayrıca hesaplanabilir."], ["Liman ve marina giderleri", "Bazı yatlarda dahil, bazılarında ayrıca ödenir."], ["İçecekler", "Alkollü ve alkolsüz içecekler çoğu yatta ayrıca hesaplanır."], ["KDV", "Bazı yatların fiyatında dahil, bazılarında hariçtir; yatın sayfasında yazar."]] },
      { h: "Yemekli bir yat mı istiyorsunuz?", p: ["Talebinizde \"yemekler dahil olsun\" diye yazın; teklifi yemekli seçeneklerle hazırlayalım ve neyin dahil olduğunu açıkça belirtelim."] },
    ],
    boats: { title: "Kabinli guletler", types: ["Gulet"], sort: "guests-desc", all: "/tekne-tipleri/gulet" },
    faq: [["Yat tatilinde yemekleri kim yapar?", "Mürettebatlı yatlarda yemekleri aşçı hazırlar. Yolculuktan önce yemek tercihlerinizi ve alerjilerinizi paylaşırsınız; menü buna göre planlanır."], ["Kendi içeceğimi getirebilir miyim?", "Çoğu yatta getirebilirsiniz, ancak yata özel kurallar olabilir; önceden sorun."]],
    links: [["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Ucuz yat tatili", "/ucuz-tekne-tatili"], ["Kiralama süreci", "/kiralama-sureci"], ["Sık sorulan sorular", "/sss"]],
  }),
  L({
    slug: "ozel-yat-kiralama", title: "Özel Tekne Kiralama ve Özel Gulet Kiralama | Size Özel Yat | Yatpaketi",
    description: "Özel tekne kiralama ve özel gulet kiralama: yat yalnızca sizin grubunuz için, kabin paylaşımı yok. Rota, menü ve tempo size göre. Göcek, Fethiye, Bodrum, Marmaris.",
    eyebrow: "Size özel", h1: "Özel yat ve gulet kiralama",
    lead: `${WHOLE} Rota, yemek saatleri ve tatilin temposu sizin isteğinize göre planlanır.`,
    waText: "Merhaba, grubumuza özel bir yat kiralamak istiyoruz. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Özel kiralamanın farkı", p: ["Kabin kiralamada (kabin charter) aynı yatta tanımadığınız misafirlerle birlikte seyredersiniz ve rota önceden bellidir. Özel kiralamada ise yatın tamamı sizindir: hangi koyda ne kadar kalacağınızı kaptanla birlikte siz belirlersiniz. Yatpaketi'nde yalnızca bütün yat kiralanır, kabin kiralama sunulmaz."] },
    ],
    boats: { title: "Özel kiralanan guletler ve yatlar", sort: "guests-desc", all: "/tekneler" },
    faq: [["Kabin kiralama yapıyor musunuz?", "Hayır. Yatpaketi'ndeki yatlar bütün olarak, yalnızca sizin grubunuz için kiralanır."], ["Özel kiralamada rotayı kim belirler?", "İsteklerinizi kaptana iletirsiniz; kaptan güvenlik ve hava durumunu göz önünde tutarak rotayı sizinle birlikte planlar."], ["Fiyata neler dahil?", INCL]],
    links: [["Haftalık yat kiralama", "/haftalik-tekne-kiralama"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"], ["Balayında yat tatili", "/balayi-yat-tatili"], ["Arkadaş grubuyla yat tatili", "/arkadas-grubu-yat-tatili"]],
  }),
  L({
    slug: "guvenilir-yat-kiralama", title: "Güvenilir Yat ve Tekne Kiralama | Kiralamadan Önce Nelere Dikkat Edilmeli | Yatpaketi",
    description: "Güvenilir yat kiralama ve güvenilir tekne kiralama için kontrol listesi: yazılı teklif, sözleşme, dahil olanlar, ödeme ve iptal koşulları. Yatpaketi'nde süreç nasıl işler?",
    eyebrow: "Güvenle kiralayın", h1: "Güvenilir yat kiralama",
    lead: "Yat kiralamak önemli bir harcamadır. Kiralamadan önce birkaç şeyi kontrol etmek, tatilinizin beklediğiniz gibi geçmesini sağlar.",
    sections: [
      { h: "Yat kiralamadan önce kontrol listesi", items: [["Yazılı teklif", "Tarih, yat, fiyat ve fiyata dahil olan kalemler yazılı olmalı."], ["Sözleşme", "Ödeme planı, iptal ve değişiklik koşulları sözleşmede açıkça yer almalı."], ["Dahil olanlar", "Kaptan, mürettebat, yakıt, yemek, liman giderleri ve KDV'nin dahil olup olmadığını tek tek sorun."], ["Yatın bilgileri", "Kabin ve misafir sayısı, yatın boyu, yapım ve yenileme yılı ile yatın fotoğraflarına bakın."], ["Doğrudan iletişim", "Sorularınızı kiralamadan önce sorabileceğiniz bir kişi olmalı."]] },
      { h: "Yatpaketi'nde süreç nasıl işler?", p: ["Her yatın sayfasında kabin, misafir ve mürettebat sayısı, donanım ve fotoğraflar yer alır. Talebinizi aldığımızda müsaitliği kontrol edip yazılı teklif göndeririz; teklifi onaylarsanız sözleşme hazırlanır. Sorularınızı WhatsApp'tan doğrudan bize sorabilirsiniz."] },
    ],
    faq: [["Ödeme nasıl yapılır?", "Ödeme planı teklifte ve sözleşmede yazar. Bazı kiralamalarda kumanya ya da yakıt için avans ya da depozito istenebilir; varsa tutarı ve iade koşulları yazılı olarak bildirilir."], ["İptal edersem ne olur?", "İptal ve değişiklik koşulları yata ve sözleşmeye göre değişir; teklifi onaylamadan önce bu koşulları mutlaka okuyun."]],
    links: [["Kiralama süreci", "/kiralama-sureci"], ["Sık sorulan sorular", "/sss"], ["Kaptanlı yat kiralama", "/kaptanli-tekne-kiralama"], ["Hakkımızda", "/hakkimizda"]],
  }),

  // ---- Özel günler ----
  L({
    slug: "yatta-evlilik-teklifi", title: "Yatta Evlilik Teklifi | Teknede Evlilik Teklifi Organizasyonu | Yatpaketi",
    description: "Yatta evlilik teklifi için fikirler ve planlama: gün batımında sakin bir koy, süsleme ve yemek. Göcek, Fethiye ve Bodrum'da teknede evlilik teklifi için teklif alın.",
    eyebrow: "Özel günler", h1: "Yatta evlilik teklifi",
    lead: "Gün batımında sakin bir koy, yalnızca ikinize ait bir yat. Evlilik teklifi için yatta geçen bir akşam unutulmaz bir an olur.",
    waText: "Merhaba, yatta evlilik teklifi planlamak istiyorum. Tarih ve yer: ",
    sections: [
      { h: "Nasıl planlanır?", p: ["Teklif çoğunlukla bir yat tatilinin akşamına, gün batımı saatine planlanır. Süsleme, çiçek, pasta ya da müzik gibi isteklerinizi talep sırasında yazın; yatın imkânlarına göre mürettebata iletir ve neyin yapılabileceğini size yazılı olarak bildiririz."] },
      { h: "Kısa süreli kiralama", p: ["Yatların çoğu en az 3 gece kiralanır. Yalnızca birkaç saatlik ya da günlük bir kiralama istiyorsanız tarihinizi yazın; o gün için uygun bir yat olup olmadığını kontrol edelim."] },
    ],
    boats: { title: "Çiftlere uygun yatlar", types: ["Motoryat", "Lüks Yat"], sort: "length-asc", all: "/tekneler" },
    faq: [["Teklif için en güzel saat hangisi?", "Gün batımı en sevilen zamandır; kaptan o akşam için sakin ve manzaralı bir koy seçebilir."]],
    links: [["Balayında yat tatili", "/balayi-yat-tatili"], ["Günlük yat kiralama", "/gunluk-yat-kiralama"], ["Göcek koyları", "/gocek-koylari"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"]],
  }),
  L({
    slug: "yatta-dogum-gunu", title: "Yatta Doğum Günü | Teknede Doğum Günü Kutlaması | Yatpaketi",
    description: "Yatta doğum günü kutlaması: arkadaş ve aileyle koyda yüzme, güvertede pasta ve yemek. Göcek, Fethiye ve Bodrum'da teknede doğum günü için teklif alın.",
    eyebrow: "Özel günler", h1: "Yatta doğum günü",
    lead: "Doğum gününü bir koyda yüzerek, güvertede pasta keserek kutlamak ister misiniz? Yat, aile ve arkadaşlarla unutulmaz bir kutlama için güzel bir yer.",
    waText: "Merhaba, yatta doğum günü kutlamak istiyoruz. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Nasıl planlanır?", p: ["Kişi sayınıza göre yat seçilir, kutlama çoğunlukla bir yat tatilinin içinde bir güne planlanır. Pasta, süsleme ya da özel menü gibi isteklerinizi talep sırasında yazın; yatın imkânlarına göre neyin yapılabileceğini size yazılı olarak bildiririz. Yatların çoğu en az 3 gece kiralanır; günlük kiralama için tarihinizi yazın, uygun yat olup olmadığını kontrol edelim."] },
    ],
    boats: { title: "Kalabalık gruplara uygun yatlar", minGuests: 8, sort: "guests-desc", all: "/tekneler" },
    faq: [["Kaç kişiyle kutlama yapılabilir?", "Yatın misafir kapasitesi kadar; her yatın sayfasında misafir sayısı yazar. Konaklamasız gündüz gezilerinde kapasite farklı olabilir, bunu teklifte belirtiriz."]],
    links: [["Arkadaş grubuyla yat tatili", "/arkadas-grubu-yat-tatili"], ["Günlük yat kiralama", "/gunluk-yat-kiralama"], ["Aileyle yat tatili", "/aile-ile-yat-tatili"]],
  }),
  L({
    slug: "kurumsal-yat-organizasyonu", title: "Kurumsal Tekne Organizasyonu | Şirketler için Yat ve Gulet Kiralama | Yatpaketi",
    description: "Kurumsal tekne organizasyonu: ekip ödülü, müşteri ağırlama ve yönetim toplantıları için gulet ve yat kiralama. Göcek, Bodrum ve Marmaris'te şirketlere özel teklif.",
    eyebrow: "Kurumsal", h1: "Kurumsal yat organizasyonu",
    lead: "Ekip ödülü, müşteri ağırlama ya da küçük bir yönetim toplantısı için yat, ofis dışında farklı ve akılda kalan bir ortam sunar.",
    waText: "Merhaba, şirketimiz için yat organizasyonu planlıyoruz. Tarih ve kişi sayısı: ",
    sections: [
      { h: "Kimler için uygun?", items: [["Ekip ödülü ve motivasyon", "Birkaç gecelik bir gulet tatili ekibin birlikte vakit geçirmesini sağlar."], ["Müşteri ağırlama", "Lüks bir yatta birkaç gün, iş ortaklarını ağırlamanın farklı bir yoludur."], ["Küçük toplantılar", "Geniş salonlu yatlarda küçük gruplarla toplantı yapılabilir."]] },
      { h: "Planlama", p: ["Kişi sayınıza, tarihinize ve amacınıza göre yat ve rota önerelim. Fatura ve ödeme koşulları teklifte ve sözleşmede yazılı olarak belirtilir."] },
    ],
    boats: { title: "Geniş gruplara uygun yatlar", minGuests: 10, sort: "guests-desc", all: "/tekneler" },
    faq: [["Fatura kesiliyor mu?", "Fatura ve ödeme koşulları teklifte ve sözleşmede yazılı olarak belirtilir; şirket bilgilerinizi talep sırasında paylaşabilirsiniz."]],
    links: [["Arkadaş grubuyla yat tatili", "/arkadas-grubu-yat-tatili"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"], ["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"]],
  }),

  // ---- Bölgeler ----
  L({
    slug: "mugla-tekne-kiralama", title: "Muğla Tekne Kiralama | Muğla Yat ve Gulet Kiralama | Yatpaketi",
    description: "Muğla tekne kiralama: Bodrum, Marmaris, Datça, Bozburun, Fethiye ve Göcek çıkışlı gulet ve yat kiralama. Muğla'nın koylarında mavi tur için teklif alın.",
    eyebrow: "Muğla", h1: "Muğla yat kiralama",
    lead: "Türkiye'de mavi turun en çok yapıldığı kıyılar Muğla'dadır. Bodrum'dan Göcek'e kadar her limanın kendine özgü koyları ve rotaları vardır.",
    sections: [
      { h: "Muğla'nın yat limanları", items: [["Göcek", "Korunaklı koylar ve 12 Adalar."], ["Fethiye", "Ölüdeniz, Kelebekler Vadisi ve Fethiye Körfezi'nin adaları."], ["Marmaris", "Hisarönü ve Orhaniye koyları, Ekincik üzerinden Dalyan."], ["Bozburun", "Gulet ustalarının köyü, Selimiye ve Söğüt."], ["Datça", "Knidos ve yarımadanın iki yanındaki koylar."], ["Bodrum", "Gökova Körfezi ve Yunan adaları."]] },
    ],
    boats: { title: "Muğla çıkışlı yatlar", ports: ["gocek", "fethiye", "marmaris", "bozburun", "bodrum"], sort: "guests-desc", all: "/tekneler" },
    faq: [["Muğla'da hangi liman daha uygun?", "İlk kez mavi tura çıkanlar için Göcek ve Fethiye'nin korunaklı koyları rahattır; Yunan adalarını görmek isteyenler Bodrum'u, sakin köy koylarını sevenler Bozburun ve Marmaris'i seçebilir."], ["Ne zaman gidilir?", SEASON]],
    links: [["Ege'de yat kiralama", "/ege-tekne-kiralama"], ["Akdeniz'de yat kiralama", "/akdeniz-tekne-kiralama"], ["Datça yat kiralama", "/datca-yat-kiralama"], ["Mavi tur", "/mavi-tur"]],
  }),
  L({
    slug: "ege-tekne-kiralama", title: "Ege Tekne Kiralama | Ege'de Gulet ve Yat Kiralama | Yatpaketi",
    description: "Ege tekne kiralama: Bodrum, Marmaris, Bozburun ve Datça çıkışlı gulet ve yat kiralama, Gökova ve Hisarönü koyları, Yunan adaları. Ege'de mavi tur için teklif alın.",
    eyebrow: "Ege", h1: "Ege'de yat kiralama",
    lead: "Ege kıyısında Bodrum, Datça, Bozburun ve Marmaris arasındaki koylar, mavi turun en klasik rotalarını oluşturur. Rüzgârı biraz daha serin, koyları çam kokulu bir deniz.",
    sections: [
      { h: "Ege'nin mavi tur bölgeleri", items: [["Gökova Körfezi", "Bodrum'dan başlayan rotalar: Orak Adası, Çökertme, İngiliz Limanı, Sedir Adası."], ["Datça Yarımadası", "Knidos antik kenti, Palamutbükü ve yarımadanın iki yanındaki koylar."], ["Hisarönü Körfezi", "Bozburun, Selimiye, Orhaniye ve Söğüt'ün sakin köy koyları."], ["Yunan adaları", "Pasaport işlemleriyle Kos, Rodos ve Simi."]] },
    ],
    boats: { title: "Ege çıkışlı yatlar", ports: ["bodrum", "marmaris", "bozburun"], sort: "guests-desc", all: "/tekneler" },
    faq: [["Ege'de meltem rüzgârı seyri etkiler mi?", "Yazın öğleden sonraları esen meltem bazı günler açık denizde seyri zorlaştırabilir; kaptan rotayı buna göre korunaklı koylardan planlar."]],
    links: [["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"], ["Marmaris gulet kiralama", "/marmaris-gulet-kiralama"], ["Bozburun gulet kiralama", "/bozburun-gulet-kiralama"], ["Datça yat kiralama", "/datca-yat-kiralama"], ["Akdeniz'de yat kiralama", "/akdeniz-tekne-kiralama"]],
  }),
  L({
    slug: "akdeniz-tekne-kiralama", title: "Akdeniz Tekne Kiralama | Fethiye, Göcek, Kaş ve Kekova Yat Kiralama | Yatpaketi",
    description: "Akdeniz tekne kiralama: Göcek, Fethiye, Ölüdeniz, Kaş ve Kekova çıkışlı gulet ve motoryat kiralama. Akdeniz'in berrak koylarında mavi tur için teklif alın.",
    eyebrow: "Akdeniz", h1: "Akdeniz'de yat kiralama",
    lead: "Göcek'ten Kekova'ya uzanan kıyı, berrak suyu, ormanla çevrili koyları ve antik kalıntılarıyla Akdeniz'de yat tatilinin en sevilen bölgesidir.",
    sections: [
      { h: "Akdeniz'in mavi tur bölgeleri", items: [["Göcek ve 12 Adalar", "Birbirine yakın, korunaklı koylar."], ["Fethiye ve Ölüdeniz", "Ölüdeniz, Kelebekler Vadisi, Gemiler Adası."], ["Kaş ve Kekova", "Batık şehir kalıntıları, Kaleköy ve Meis Adası."]] },
    ],
    boats: { title: "Göcek ve Fethiye çıkışlı yatlar", ports: ["gocek", "fethiye", "kas-kekova"], sort: "guests-desc", all: "/tekneler" },
    faq: [["Akdeniz'de deniz suyu ne zaman ısınır?", "Haziran'dan Ekim'e kadar deniz yüzmek için sıcaktır; en sıcak aylar Temmuz ve Ağustos'tur."]],
    links: [["Göcek gulet kiralama", "/gocek-gulet-kiralama"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Ölüdeniz yat kiralama", "/oludeniz-yat-kiralama"], ["Kaş ve Kekova yat kiralama", "/limanlar/kas-kekova"], ["Ege'de yat kiralama", "/ege-tekne-kiralama"]],
  }),
  L({
    slug: "oludeniz-yat-kiralama", title: "Ölüdeniz Tekne Kiralama | Ölüdeniz ve Kelebekler Vadisi Yat Turu | Yatpaketi",
    description: "Ölüdeniz tekne kiralama: Fethiye çıkışlı gulet ve yatlarla Ölüdeniz, Kelebekler Vadisi ve Gemiler Adası. Ölüdeniz'de yat tatili için teklif alın.",
    eyebrow: "Ölüdeniz", h1: "Ölüdeniz'de yat tatili", crumb: ["Fethiye yat kiralama", "/limanlar/fethiye"],
    lead: "Ölüdeniz ve hemen yanındaki Kelebekler Vadisi, Fethiye çıkışlı yat rotalarının en çok fotoğraflanan duraklarıdır. Yatlar Fethiye'den kalkar ve Ölüdeniz açıklarında demirler.",
    sections: [
      { h: "Ölüdeniz çevresindeki duraklar", items: [["Ölüdeniz", "Turkuaz suyu ve uzun kumsalıyla bilinir; yatlar lagünün dışında, koyda demirler."], ["Kelebekler Vadisi", "Yalnızca denizden ya da zorlu bir patikadan ulaşılan, yüksek kayalıklar arasındaki koy."], ["Gemiler Adası", "Bizans dönemine ait kilise ve yapı kalıntılarıyla dolu ada."], ["Mavi Mağara", "Kelebekler Vadisi yakınında, yüzerek girilen deniz mağarası."]] },
    ],
    boats: { title: "Fethiye çıkışlı yatlar", ports: ["fethiye"], sort: "guests-desc", all: "/limanlar/fethiye" },
    faq: [["Ölüdeniz'den yat kalkıyor mu?", "Konaklamalı yatlar genellikle Fethiye'den kalkar; Ölüdeniz rotanın bir durağı olarak planlanır."]],
    links: [["Fethiye yat kiralama", "/limanlar/fethiye"], ["Fethiye koyları", "/fethiye-koylari"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Akdeniz'de yat kiralama", "/akdeniz-tekne-kiralama"]],
  }),
  L({
    slug: "datca-yat-kiralama", title: "Datça Yat Kiralama | Datça Tekne ve Gulet Kiralama, Knidos Rotası | Yatpaketi",
    description: "Datça yat kiralama: Bodrum, Marmaris ve Bozburun çıkışlı gulet ve yatlarla Knidos, Palamutbükü ve Datça koyları. Datça tekne kiralama için teklif alın.",
    eyebrow: "Datça", h1: "Datça yat kiralama",
    lead: "Datça Yarımadası, bir yanında Gökova, öbür yanında Hisarönü Körfezi ile iki denizin arasında uzanır. Yat rotalarında Bodrum, Marmaris ya da Bozburun'dan gelinerek uğranır.",
    sections: [
      { h: "Datça'da uğranan yerler", items: [["Knidos", "Yarımadanın ucundaki antik kent; yat demirleyip kalıntıları gezebilirsiniz."], ["Palamutbükü", "Uzun çakıl plajı ve balık lokantalarıyla bilinen köy."], ["Datça ve Eski Datça", "Taş evleriyle küçük bir kasaba; akşam yürüyüşü için uygun."], ["Hisarönü tarafı koyları", "Bencik, Selimiye ve Orhaniye'ye kısa seyir."]] },
      { h: "Datça'ya hangi limandan gidilir?", p: ["Datça'dan kalkan yat az olduğu için yatlar çoğunlukla Bodrum, Marmaris ya da Bozburun'dan kalkar ve Datça'yı rotaya katar. Aşağıda bu limanlardan kalkan yatları görebilirsiniz."] },
    ],
    boats: { title: "Datça'yı rotaya katabilen yatlar", ports: ["bozburun", "marmaris", "bodrum"], sort: "guests-desc", all: "/tekneler" },
    faq: [["Datça'dan Yunan adalarına gidilir mi?", "Evet, Simi ve Rodos gibi adalara pasaport işlemleriyle gidilebilir; Datça – Yunan adaları rotasını inceleyebilirsiniz."]],
    links: [["Bodrum – Datça – Hisarönü rotası", "/rotalar/bodrum-datca-hisaronu-korfezi"], ["Datça – Yunan adaları rotası", "/rotalar/datca-yunan-adalari"], ["Selimiye ve Orhaniye yat kiralama", "/selimiye-orhaniye-yat-kiralama"], ["Ege'de yat kiralama", "/ege-tekne-kiralama"]],
  }),
  L({
    slug: "selimiye-orhaniye-yat-kiralama", title: "Selimiye ve Orhaniye Yat Kiralama | Hisarönü Körfezi Tekne Tatili | Yatpaketi",
    description: "Selimiye ve Orhaniye yat kiralama: Bozburun ve Marmaris çıkışlı gulet ve yatlarla Kız Kumu, Selimiye köyü ve Hisarönü Körfezi'nin sakin koylarında tekne tatili.",
    eyebrow: "Hisarönü Körfezi", h1: "Selimiye ve Orhaniye yat kiralama",
    lead: "Hisarönü Körfezi'ndeki Selimiye ve Orhaniye, sakin suları ve köy lokantalarıyla mavi turun en huzurlu duraklarındandır. Yatlar Bozburun ve Marmaris'ten kalkar.",
    sections: [
      { h: "Körfezde uğranan yerler", items: [["Orhaniye ve Kız Kumu", "Denizin ortasına doğru uzanan, üzerinde yürünebilen ince kum dili."], ["Selimiye", "Kıyısı lokantalarla dolu küçük bir köy; akşam demirlemesi için sevilir."], ["Söğüt", "Sakin bir köy koyu ve balık lokantaları."], ["Bozburun", "Gulet ustalarının köyü, çoğu rotanın başlangıcı."]] },
    ],
    boats: { title: "Bozburun ve Marmaris çıkışlı yatlar", ports: ["bozburun", "marmaris"], sort: "guests-desc", all: "/tekneler" },
    faq: [["Selimiye'den yat kalkıyor mu?", "Yatlar genellikle Bozburun ya da Marmaris'ten kalkar; Selimiye ve Orhaniye rotanın durakları olarak planlanır."]],
    links: [["Bozburun gulet kiralama", "/bozburun-gulet-kiralama"], ["Bozburun koyları", "/bozburun-koylari"], ["Marmaris gulet kiralama", "/marmaris-gulet-kiralama"], ["Datça yat kiralama", "/datca-yat-kiralama"]],
  }),
  L({
    slug: "rodos-kos-simi-yat-turu", title: "Rodos, Kos ve Simi Yat Turu | Yunan Adalarına Tekne Turu | Yatpaketi",
    description: "Rodos, Kos ve Simi yat turu: Bodrum, Marmaris ve Datça çıkışlı gulet ve yatlarla Yunan adalarına mavi tur. Pasaport, giriş işlemleri ve rotalar.",
    eyebrow: "Yunan adaları", h1: "Rodos, Kos ve Simi yat turu", crumb: ["Yunan adalarına yat kiralama", "/limanlar/yunan-adalari"],
    lead: "Bodrum, Datça ve Marmaris'ten Yunan adalarına yatla gitmek mümkündür. Kos, Rodos ve Simi bu rotalarda en sık uğranan adalardır.",
    sections: [
      { h: "Adalar", items: [["Kos", "Bodrum'un tam karşısında; kısa bir seyirle ulaşılır."], ["Rodos", "Surlarla çevrili eski şehri ve limanıyla bilinir; Marmaris ve Datça'ya yakındır."], ["Simi", "Renkli evleriyle küçük bir ada; Datça ve Bozburun'a yakındır."]] },
      { h: "Pasaport ve giriş işlemleri", p: ["Yunan adaları rotalarında Türkiye'den çıkış ve adalara giriş işlemleri yapılır. Misafirlerin pasaportu gerekir ve vize durumu vatandaşlığa göre değişir. Rotayı ve işlemleri tarihinize göre birlikte planlıyoruz."] },
    ],
    boats: { title: "Yunan adaları rotalarına uygun yatlar", ports: ["yunan-adalari", "bodrum", "marmaris"], sort: "length-desc", all: "/limanlar/yunan-adalari" },
    faq: [["Yunan adalarına gitmek için vize gerekir mi?", "Vize durumu vatandaşlığınıza göre değişir. Türk vatandaşlarının çoğu için vize gerekir; güncel kuralları seyahatten önce kontrol edin."]],
    links: [["Yunan adalarına yat kiralama", "/limanlar/yunan-adalari"], ["Bodrum – Yunan adaları rotası", "/rotalar/bodrum-yunan-adalari"], ["Marmaris – Yunan adaları rotası", "/rotalar/marmaris-yunan-adalari"], ["Datça – Yunan adaları rotası", "/rotalar/datca-yunan-adalari"]],
  }),

  // ---- Koy rehberleri ----
  L({
    slug: "gocek-koylari", title: "Göcek Koyları ve 12 Adalar: İsimleri ve Tekne Turu Rehberi | Yatpaketi",
    description: "Göcek koyları ve 12 Adalar: Yassıca Adaları, Bedri Rahmi, Hamam Koyu, Boynuzbükü, Tersane Adası. Koyların isimleri, özellikleri ve Göcek tekne turu rotası.",
    eyebrow: "Koy rehberi", h1: "Göcek koyları ve 12 Adalar", crumb: ["Göcek yat kiralama", "/limanlar/gocek"],
    lead: "Göcek Körfezi, birbirine kısa mesafede onlarca koy ve adacıktan oluşur. Halk arasında \"12 Adalar\" denen bu bölge, yatla koy koy dolaşmak için idealdir.",
    sections: [
      { h: "Göcek'in en sevilen koyları", items: [["Yassıca Adaları", "Sığ ve turkuaz suyuyla adacıklar arası yüzme ve şnorkel için çok sevilir."], ["Zeytin Adası", "Yassıcalar'ın yakınında, sakin bir öğle molası yeri."], ["Tersane Adası", "Eski tersane kalıntılarıyla bilinen ada; kıyıda kısa bir yürüyüş yapılabilir."], ["Bedri Rahmi Koyu", "Ressam Bedri Rahmi Eyüboğlu'nun kayaya çizdiği balık resmiyle bilinir; akşam demirlemesi için sevilir."], ["Hamam Koyu", "Kıyıdaki, kısmen denizin içinde kalan eski hamam kalıntılarıyla bilinir."], ["Boynuzbükü", "Ormanın denize uzandığı derin ve sakin bir koy."], ["Akvaryum Koyu", "Adını berrak suyundan alır; dipteki kum ve balıklar görünür."], ["Sarsala Koyu", "Körfezin batı tarafında, geniş ve çam ağaçlarıyla çevrili bir koy."]] },
      { h: "Göcek koylarını nasıl gezersiniz?", p: ["Koyların çoğuna yalnızca denizden ulaşılır. Bir yatla birkaç gece kalırsanız her gün başka bir koyda yüzer, geceyi sakin bir koyda geçirirsiniz. Gün gün program için Göcek Körfezi ve 12 Adalar rotasına bakabilirsiniz."] },
    ],
    boats: { title: "Göcek çıkışlı yatlar", ports: ["gocek"], sort: "guests-desc", all: "/limanlar/gocek" },
    faq: [["Göcek 12 Adalar'da kaç koy var?", "Adı 12 Adalar olsa da bölgede çok daha fazla ada ve koy vardır; bir haftalık rotada bunların önemli bir kısmı görülebilir."], ["Göcek koylarına arabayla gidilir mi?", "Koyların çoğuna karayolu yoktur, yalnızca denizden ulaşılır. Bu yüzden koyları gezmenin en rahat yolu yattır."]],
    links: [["Göcek Körfezi ve 12 Adalar rotası", "/rotalar/gocek-korfezi-12-adalar"], ["Göcek gulet kiralama", "/gocek-gulet-kiralama"], ["Göcek yat kiralama", "/limanlar/gocek"], ["Fethiye koyları", "/fethiye-koylari"]],
  }),
  L({
    slug: "fethiye-koylari", title: "Fethiye Koyları: İsimleri ve Tekne Turu Koyları Rehberi | Yatpaketi",
    description: "Fethiye koyları ve tekne turu koyları: Ölüdeniz, Kelebekler Vadisi, Gemiler Adası, Kızılada, Soğuksu. Koyların özellikleri ve Fethiye çıkışlı yat rotaları.",
    eyebrow: "Koy rehberi", h1: "Fethiye koyları", crumb: ["Fethiye yat kiralama", "/limanlar/fethiye"],
    lead: "Fethiye Körfezi'nin adaları ve Ölüdeniz'e uzanan kıyı, yatla gezilecek pek çok koy sunar.",
    sections: [
      { h: "Fethiye'nin en sevilen koyları", items: [["Ölüdeniz", "Turkuaz suyu ve uzun kumsalıyla Türkiye'nin en bilinen koylarından."], ["Kelebekler Vadisi", "Yüksek kayalıklar arasındaki, denizden ulaşılan koy."], ["Gemiler Adası", "Bizans dönemine ait kalıntılarla dolu ada; gün batımında yürüyüş için sevilir."], ["Kızılada", "Fethiye Körfezi'nin girişindeki deniz feneriyle bilinen ada."], ["Soğuksu Koyu", "Kayalardan süzülen serin tatlı suyuyla bilinen koy."], ["Şövalye Adası", "Fethiye limanının hemen önündeki ada."]] },
    ],
    boats: { title: "Fethiye çıkışlı yatlar", ports: ["fethiye"], sort: "guests-desc", all: "/limanlar/fethiye" },
    faq: [["Fethiye'den en yakın koylar hangileri?", "Şövalye Adası ve körfezdeki adalar kısa seyir mesafesindedir; Ölüdeniz ve Kelebekler Vadisi de Fethiye çıkışlı rotalarda ilk günlerde uğranan duraklardır."]],
    links: [["Fethiye yat kiralama", "/limanlar/fethiye"], ["Ölüdeniz'de yat tatili", "/oludeniz-yat-kiralama"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Göcek koyları", "/gocek-koylari"]],
  }),
  L({
    slug: "bozburun-koylari", title: "Bozburun Koyları: Selimiye, Söğüt, Bozukkale ve Kız Kumu | Tekne Turu Rehberi | Yatpaketi",
    description: "Bozburun koyları: Selimiye, Söğüt, Orhaniye Kız Kumu, Bozukkale, Serçe Limanı ve Sömbeki Koyu. Bozburun çıkışlı tekne turu ve yat rotaları.",
    eyebrow: "Koy rehberi", h1: "Bozburun koyları", crumb: ["Bozburun yat kiralama", "/limanlar/bozburun"],
    lead: "Bozburun Yarımadası'nın koyları kalabalıktan uzak, sakin ve doğal kalmış yerlerdir. Yavaş bir tempoyla koy koy dolaşmak isteyenler için biçilmiş kaftandır.",
    sections: [
      { h: "Bozburun'un en sevilen koyları", items: [["Selimiye", "Kıyısı lokantalarla dolu köy; akşam demirlemesi için sevilir."], ["Söğüt", "Sakin bir köy koyu ve balık lokantaları."], ["Orhaniye ve Kız Kumu", "Denizin ortasına uzanan, üzerinde yürünebilen kum dili."], ["Bozukkale", "Antik Loryma kalesinin yükseldiği korunaklı koy."], ["Serçe Limanı", "Dar girişli, doğal bir sığınak."], ["Sömbeki Koyu", "Geniş ve sakin bir koy, yüzme molası için uygun."]] },
    ],
    boats: { title: "Bozburun ve Marmaris çıkışlı yatlar", ports: ["bozburun", "marmaris"], sort: "guests-desc", all: "/limanlar/bozburun" },
    faq: [["Bozburun koyları ne zaman gezilir?", SEASON]],
    links: [["Bozburun yat kiralama", "/limanlar/bozburun"], ["Bozburun gulet kiralama", "/bozburun-gulet-kiralama"], ["Selimiye ve Orhaniye yat kiralama", "/selimiye-orhaniye-yat-kiralama"], ["Bozburun – Hisarönü rotası", "/rotalar/bozburun-hisaronu-korfezi"]],
  }),
  L({
    slug: "bodrum-koylari", title: "Bodrum Koyları: Orak Adası, Çökertme, İngiliz Limanı | Tekne Turu Koyları | Yatpaketi",
    description: "Bodrum koyları ve tekne turu koyları: Orak Adası, Karaada, Çökertme, İngiliz Limanı, Sedir Adası, Kargı. Bodrum çıkışlı gulet ve yat rotaları.",
    eyebrow: "Koy rehberi", h1: "Bodrum koyları", crumb: ["Bodrum yat kiralama", "/limanlar/bodrum"],
    lead: "Bodrum'dan başlayan rotalar Gökova Körfezi'nin çam ormanlarıyla çevrili koylarına ve Ege'nin berrak sularına uzanır.",
    sections: [
      { h: "Bodrum'un en sevilen koyları", items: [["Orak Adası", "Turkuaz suyuyla Gökova'nın en çok fotoğraflanan duraklarından."], ["Karaada", "Bodrum'un karşısında, içinde sıcak su kaynağı olan bir mağarasıyla bilinen ada."], ["Çökertme", "Türküsüyle ünlü, sakin bir köy koyu."], ["İngiliz Limanı", "Dar girişli, rüzgârdan korunaklı bir koy."], ["Sedir Adası", "Kleopatra Plajı'nın bulunduğu ada; plajın kumu koruma altındadır."], ["Kargı Koyu", "Bodrum yarımadasında kumsalıyla bilinen koy."]] },
    ],
    boats: { title: "Bodrum çıkışlı yatlar", ports: ["bodrum"], sort: "guests-desc", all: "/limanlar/bodrum" },
    faq: [["Sedir Adası'nda denize girilir mi?", "Adada denize girilebilir, ancak Kleopatra Plajı'nın kumu koruma altında olduğu için plajda kurallara uyulması gerekir."]],
    links: [["Bodrum yat kiralama", "/limanlar/bodrum"], ["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"], ["Bodrum – Gökova rotası", "/rotalar/bodrum-gokova-korfezi-rotasi"], ["Rodos, Kos ve Simi yat turu", "/rodos-kos-simi-yat-turu"]],
  }),

  // ---- Rehber yazıları ----
  L({
    slug: "yat-tatilinde-yaniniza-alinacaklar", title: "Tekne Tatilinde Yanınıza Alınması Gerekenler: Yat Tatili Çanta Listesi | Yatpaketi",
    description: "Tekne tatilinde yanınıza alınması gerekenler: yumuşak çanta, güneş koruması, ilaçlar, kıyafet ve belgeler. Yat ve gulet tatili için hazırlık listesi.",
    eyebrow: "Rehber", h1: "Yat tatilinde yanınıza alınacaklar", crumb: ["Rehber", "/rehber"],
    lead: "Yatta yer sınırlıdır; doğru hazırlanırsanız hem kabininiz rahat olur hem de ihtiyacınız olan her şey yanınızda olur.",
    sections: [
      { h: "Çanta", p: ["Sert valiz yerine katlanabilen yumuşak bir çanta alın; kabinlerde dolap alanı küçüktür ve yumuşak çanta kolayca saklanır."] },
      { h: "Liste", items: [["Belgeler", "Kimlik ya da pasaport (Yunan adaları rotasında pasaport şart), varsa vize."], ["Güneş koruması", "Yüksek faktörlü güneş kremi, şapka, güneş gözlüğü; denizde güneş daha etkilidir."], ["Kıyafet", "Birkaç mayo, hafif ve rahat kıyafetler, akşamlar için ince bir hırka ya da rüzgârlık."], ["Ayakkabı", "Güvertede çıplak ayak dolaşılır; kıyı yürüyüşleri için hafif bir ayakkabı ve deniz ayakkabısı yeterli."], ["İlaçlar", "Düzenli kullandığınız ilaçlar ve deniz tutmasına karşı bir ilaç."], ["Elektronik", "Şarj aletleri, powerbank ve telefon için su geçirmez bir kılıf."], ["Diğer", "Şnorkel maskeniz varsa kendi maskeniz, kitap ve nakit para (köylerde ve küçük lokantalarda işe yarar)."]] },
      { h: "Yanınıza almanıza gerek olmayanlar", p: ["Havlu ve nevresim genellikle yatta bulunur. Saç kurutma makinesi gibi yüksek güç çeken cihazlar jeneratör çalışmıyorken kullanılamayabilir; önceden sorun."] },
    ],
    faq: [["Yatta havlu var mı?", "Çoğu yatta kabin havlusu ve nevresim bulunur; plaj havlusunun olup olmadığını önceden sorabilirsiniz."]],
    links: [["Gulet mi motoryat mı?", "/gulet-mi-motoryat-mi"], ["Mavi tur", "/mavi-tur"], ["Sık sorulan sorular", "/sss"], ["Aileyle yat tatili", "/aile-ile-yat-tatili"]],
  }),
  L({
    slug: "gulet-mi-motoryat-mi", title: "Gulet mi Motoryat mı? Tekne Tatili için Doğru Yatı Seçmek | Yatpaketi",
    description: "Gulet mi motoryat mı, yoksa yelkenli ya da lüks yat mı? Kişi sayısı, hız, konfor ve bütçeye göre tekne tatili için doğru yatı seçme rehberi.",
    eyebrow: "Rehber", h1: "Gulet mi motoryat mı?", crumb: ["Rehber", "/rehber"],
    lead: "Doğru yat; kaç kişi olduğunuza, ne kadar yol gitmek istediğinize ve nasıl bir tempo sevdiğinize göre değişir.",
    sections: [
      { h: "Karşılaştırma", items: [["Gulet", "Geniş güverte, çok kabin, yavaş ve keyifli bir tempo. Kalabalık aile ve arkadaş grupları için ideal."], ["Motoryat", "Hızlı ve konforlu; aynı sürede daha çok koy görülür. Küçük gruplar ve çiftler için uygun. Yakıt maliyeti seyir süresine bağlıdır."], ["Yelkenli ve katamaran", "Rüzgârla sessiz bir seyir; katamaran iki gövdeli yapısıyla daha dengelidir. Küçük gruplar için."], ["Lüks yat", "Geniş mürettebat, jakuzi ve su oyuncakları gibi ayrıcalıklar; kişiye özel hizmet isteyenler için."]] },
      { h: "Kısaca", p: ["8 kişiden kalabalıksanız ve acele etmeden koy koy gezmek istiyorsanız gulet; daha az kişiyle daha çok yer görmek istiyorsanız motoryat doğru seçimdir."] },
    ],
    faq: [["Deniz tutmasına hangisi daha iyi?", "Büyük ve geniş yatlar daha dengeli seyreder; katamaranlar da iki gövdeleri sayesinde daha az sallanır. Kaptan rotayı korunaklı koylardan planlayarak sallantıyı azaltabilir."]],
    links: [["Gulet kiralama", "/tekne-tipleri/gulet"], ["Motoryat kiralama", "/tekne-tipleri/motoryat"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"], ["Yat tatilinde yanınıza alınacaklar", "/yat-tatilinde-yaniniza-alinacaklar"]],
  }),
];

export const LANDINGS: Record<string, Landing> = Object.fromEntries(LIST.map((x) => [x.slug, x]));
export const LANDING_SLUGS = LIST.map((x) => x.slug);

// ---- Diller ----
// İngilizce ve Rusça sürümler aynı adreste durur (/en/..., /ru/...); metinleri landings-en.ts ve landings-ru.ts'de.
import { LANDINGS_EN } from "./landings-en";
import { LANDINGS_RU } from "./landings-ru";
export function landingFor(slug: string, lang: "tr" | "en" | "ru"): Landing | null {
  const m = lang === "ru" ? LANDINGS_RU : lang === "en" ? LANDINGS_EN : LANDINGS;
  return m[slug] ?? null;
}
export const landingLangs = (slug: string) => (["en", "ru"] as const).filter((l) => !!landingFor(slug, l));
