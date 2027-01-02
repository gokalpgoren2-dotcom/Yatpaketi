// Arama motorları için liman ve yat tipi sayfalarının altına eklenen Türkçe tanıtım metinleri.
// Görünen metinde "tekne" yerine "yat" yazılır (sitenin kuralı); "tekne" yalnızca Google başlık/açıklamasında geçer.
export type SeoBlock = { title: string; paras: string[]; links: [string, string][] };

export const PORT_SEO: Record<string, SeoBlock> = {
  gocek: {
    title: "Göcek'te yat kiralama",
    paras: [
      "Göcek, Fethiye Körfezi'nin korunaklı koylarıyla mavi turun en sevilen çıkış noktalarından biridir. 12 Adalar, Yassıca Adaları, Bedri Rahmi Koyu, Tersane Adası ve Boynuzbükü gibi duraklar kısa seyir mesafesindedir; bu yüzden hem birkaç günlük kısa tatiller hem de haftalık mavi yolculuk için uygundur.",
      "Göcek çıkışlı yat kiralama seçeneklerinde gulet, motoryat, yelkenli, katamaran ve lüks yatlar bulunur. Yatların çoğu kaptan ve mürettebatla kiralanır. Fiyatlar günlük olarak verilir; Nisan, Mayıs, Ekim ve Kasım düşük sezon, Temmuz ve Ağustos yüksek sezondur. Dalaman Havalimanı'na yakınlığı da Göcek'i ulaşım açısından kolay bir başlangıç noktası yapar.",
    ],
    links: [["Göcek Körfezi ve 12 Adalar rotası", "/rotalar/gocek-korfezi-12-adalar"], ["Gulet kiralama", "/tekne-tipleri/gulet"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Mavi tur", "/mavi-tur"], ["Göcek gulet kiralama", "/gocek-gulet-kiralama"], ["Göcek koyları", "/gocek-koylari"]],
  },
  fethiye: {
    title: "Fethiye'de yat kiralama",
    paras: [
      "Fethiye çıkışlı yat kiralamada rota çoğu zaman Ölüdeniz, Kelebekler Vadisi, Gemiler Adası ve Göcek koylarına uzanır. Daha uzun bir mavi yolculukta Kaş ve Kekova'ya, batıda ise Ekincik ve Bozburun'a kadar gidilebilir.",
      "Fethiye'de gulet kiralama ve motoryat kiralama en çok tercih edilen seçeneklerdir. Kabinli yatlarda konaklamalı bir yat tatili yapılır; kaptan, mürettebat ve yemek düzeni yata göre değişir ve her yatın sayfasında yazar. Fiyatlar sezona göre günlük olarak hesaplanır.",
    ],
    links: [["Fethiye – Kekova rotası", "/rotalar/fethiye-kekova"], ["Motoryat kiralama", "/tekne-tipleri/motoryat"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Mavi tur", "/mavi-tur"], ["Fethiye gulet kiralama", "/fethiye-gulet-kiralama"], ["Fethiye motoryat kiralama", "/fethiye-motoryat-kiralama"], ["Fethiye koyları", "/fethiye-koylari"]],
  },
  bodrum: {
    title: "Bodrum'da yat kiralama",
    paras: [
      "Bodrum, Gökova Körfezi'nin sakin koylarına, Datça Yarımadası'na ve Yunan adalarına açılan bir mavi tur limanıdır. Orak Adası, Karaada ve Gökova'nın koyları kısa rotalarda; Knidos, Datça ve Kos uzun rotalarda sık uğranan duraklardır.",
      "Bodrum yat kiralama seçenekleri arasında geleneksel guletler, hızlı motoryatlar ve lüks yatlar bulunur. Bodrum gulet kiralama özellikle kalabalık aile ve arkadaş grupları için tercih edilir. Milas-Bodrum Havalimanı'na yakınlığı ulaşımı kolaylaştırır.",
    ],
    links: [["Bodrum – Gökova rotası", "/rotalar/bodrum-gokova-korfezi-rotasi"], ["Bodrum – Yunan adaları rotası", "/rotalar/bodrum-yunan-adalari"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Bodrum gulet kiralama", "/bodrum-gulet-kiralama"], ["Bodrum koyları", "/bodrum-koylari"]],
  },
  marmaris: {
    title: "Marmaris'te yat kiralama",
    paras: [
      "Marmaris, Hisarönü ve Orhaniye koylarına, Datça Yarımadası'na ve Ekincik üzerinden Dalyan'a uzanan rotaların çıkış noktasıdır. Kumlubük, Turunç, Selimiye ve Bozburun gibi duraklar Marmaris'ten başlayan mavi turun klasikleridir.",
      "Marmaris yat kiralama seçeneklerinde gulet, motoryat ve yelkenli yatlar bulunur. Konaklamalı mavi yolculuk için kabinli yatlar, daha hızlı ve kısa bir deniz tatili için motoryatlar tercih edilir. Fiyatlar her yatın sayfasında aylara göre görünür.",
    ],
    links: [["Marmaris – Hisarönü rotası", "/rotalar/marmaris-hisaronu-korfezi"], ["Marmaris – Ekincik – Fethiye rotası", "/rotalar/marmaris-ekincik-fethiye"], ["Gulet kiralama", "/tekne-tipleri/gulet"], ["Mavi tur", "/mavi-tur"], ["Marmaris gulet kiralama", "/marmaris-gulet-kiralama"], ["Selimiye ve Orhaniye", "/selimiye-orhaniye-yat-kiralama"]],
  },
  bozburun: {
    title: "Bozburun'da yat kiralama ve yat tatili",
    paras: [
      "Bozburun, gulet ustalarının köyü olarak bilinir ve sakin limanıyla huzurlu bir yat tatili için iyi bir başlangıç noktasıdır. Söğüt, Selimiye, Bozukkale ve Sömbeki Koyu çevredeki en sevilen duraklardır.",
      "Bozburun gulet kiralama ve Bozburun yat tatili, kalabalıktan uzak koylarda yüzmek ve yavaş bir tempoda seyretmek isteyenler için uygundur. Rotalar Hisarönü Körfezi'ne, Datça'ya ve Bodrum'a kadar uzatılabilir.",
    ],
    links: [["Bozburun – Hisarönü rotası", "/rotalar/bozburun-hisaronu-korfezi"], ["Bozburun – Bodrum rotası", "/rotalar/bozburun-bodrum"], ["Gulet kiralama", "/tekne-tipleri/gulet"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Bozburun gulet kiralama", "/bozburun-gulet-kiralama"], ["Bozburun koyları", "/bozburun-koylari"]],
  },
  "kas-kekova": {
    title: "Kaş ve Kekova'da yat kiralama",
    paras: [
      "Kaş ve Kekova, batık şehir kalıntıları, Kaleköy (Simena) ve berrak koylarıyla Akdeniz'in en etkileyici mavi tur bölgelerinden biridir. Meis Adası da Kaş'tan kısa bir seyir mesafesindedir.",
      "Kaş – Kekova yat kiralama seçenekleri, Fethiye'den başlayıp Kekova'ya uzanan ya da Kekova'dan batıya giden rotalarla birleştirilebilir. Guletler ve motoryatlar bölgede en sık kullanılan yat tipleridir.",
    ],
    links: [["Fethiye – Kekova rotası", "/rotalar/fethiye-kekova"], ["Kekova – Bodrum rotası", "/rotalar/kekova-bodrum"], ["Motoryat kiralama", "/tekne-tipleri/motoryat"], ["Mavi tur", "/mavi-tur"]],
  },
  "yunan-adalari": {
    title: "Yunan adalarına yat kiralama",
    paras: [
      "Bodrum, Datça ve Marmaris'ten Yunan adalarına yatla gitmek mümkündür. Kos, Rodos, Simi ve Meis bu rotalarda en sık uğranan adalardır.",
      "Yunan adaları rotalarında Türkiye'den çıkış ve adalara giriş işlemleri yapılır; misafirlerin pasaportu gerekir ve vize durumu vatandaşlığa göre değişir. Rotayı ve işlemleri tarihinize göre birlikte planlıyoruz.",
    ],
    links: [["Bodrum – Yunan adaları rotası", "/rotalar/bodrum-yunan-adalari"], ["Marmaris – Yunan adaları rotası", "/rotalar/marmaris-yunan-adalari"], ["Datça – Yunan adaları rotası", "/rotalar/datca-yunan-adalari"], ["Lüks yat kiralama", "/tekne-tipleri/luks-yat"]],
  },
};

export const CAT_SEO: Record<string, SeoBlock> = {
  gulet: {
    title: "Gulet kiralama hakkında",
    paras: [
      "Gulet, ahşap gövdesi ve geniş güvertesiyle mavi yolculuğun geleneksel yatıdır. Kabinli guletlerde haftalık ya da birkaç günlük konaklamalı bir yat tatili yapılır; kaptan, aşçı ve mürettebat çoğu zaman yatla birlikte gelir.",
      "Gulet kiralama fiyatları yatın boyuna, kabin sayısına ve sezona göre değişir. Göcek, Fethiye, Bodrum, Marmaris ve Bozburun çıkışlı guletleri bu sayfada karşılaştırabilir, her yatın sayfasında aylara göre günlük fiyatı görebilirsiniz.",
    ],
    links: [["Göcek gulet kiralama", "/limanlar/gocek"], ["Bodrum gulet kiralama", "/limanlar/bodrum"], ["Bozburun gulet kiralama", "/limanlar/bozburun"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"], ["Mavi tur", "/mavi-tur"]],
  },
  motoryat: {
    title: "Motoryat kiralama hakkında",
    paras: [
      "Motoryatlar hızlı ve konforludur; aynı sürede daha fazla koy görmek isteyenler için uygundur. Kısa bir deniz tatilinde ya da Göcek ile Kekova arası gibi daha uzun rotalarda tercih edilir.",
      "Motoryat kiralama fiyatlarına yakıt dahil olabilir ya da ayrıca hesaplanabilir; bu bilgi her yatın sayfasında fiyata dahil olanlar bölümünde yazar.",
    ],
    links: [["Göcek motoryat kiralama", "/limanlar/gocek"], ["Fethiye motoryat kiralama", "/limanlar/fethiye"], ["Bodrum motoryat kiralama", "/limanlar/bodrum"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"]],
  },
  yelkenli: {
    title: "Yelkenli ve katamaran kiralama hakkında",
    paras: [
      "Yelkenli yatlar rüzgârla sessiz bir seyir sunar; katamaranlar ise iki gövdeli yapısıyla daha dengeli seyreder ve geniş yaşam alanına sahiptir. Küçük gruplar ve çiftler için uygun seçeneklerdir.",
      "Yelkenli ve katamaran kiralama Göcek, Fethiye, Bodrum ve Marmaris çıkışlı yapılabilir. Kaptanlı seçenekler ve fiyatlar her yatın sayfasında yazar.",
    ],
    links: [["Göcek yat kiralama", "/limanlar/gocek"], ["Marmaris yat kiralama", "/limanlar/marmaris"], ["Mavi tur", "/mavi-tur"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"]],
  },
  "luks-yat": {
    title: "Lüks yat kiralama hakkında",
    paras: [
      "Lüks yatlar geniş mürettebatı, jakuzi ve su oyuncakları gibi ayrıcalıklarıyla kişiye özel bir yat tatili sunar. Rota, menü ve hizmet düzeni misafirlerin isteğine göre planlanır.",
      "Lüks yat kiralama seçenekleri Göcek, Bodrum ve Fethiye başta olmak üzere birçok limandan sunulur; Yunan adaları rotaları da planlanabilir.",
    ],
    links: [["Göcek yat kiralama", "/limanlar/gocek"], ["Bodrum yat kiralama", "/limanlar/bodrum"], ["Yunan adalarına yat kiralama", "/limanlar/yunan-adalari"], ["Yat kiralama fiyatları", "/yat-kiralama-fiyatlari"]],
  },
};
