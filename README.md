# yatpaketi

Yat kiralama platformu: yatpaketi.com (Vercel'de yayında). Türkçe, İngilizce ve Rusça.

## Teknoloji

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase (veritabanı, giriş, dosya deposu), Vercel.

## Klasörler

- `src/app` – sayfalar. `/en` ve `/ru` altında İngilizce ve Rusça sürümler, `/admin` yönetim paneli, `/musteri` Turum (misafir paneli), `/brosur` yat tanıtım PDF'leri.
- `src/components`, `src/views`, `src/lib` – sayfaların ortak parçaları ve veri işlemleri.
- `public/tekneler/<yat-adresi>/` – sitede görünen (filigranlı) yat fotoğrafları. Dosya sırası sitedeki sıradır.
- `icerik/tekneler.json` – sohbetten eklenen yatların bilgileri ve yayın ayarları.
- `icerik/temiz/<yat-adresi>/` – broşür PDF'i için filigransız fotoğraflar (sitede görünmez).
- `icerik/limanlar.json` – eksik limanlar yayın sırasında eklenir.
- `scripts/icerik-sync.mjs` – her yayında `icerik/` ve `public/tekneler/` içeriğini veritabanına işler. Değişmeyen yata dokunmaz, paneldeki düzenlemeleri ezmez.
- `public/maket/` – 360° görünüm ve etkileşimli planı olan yatlar.
- `supabase/*.sql` – veritabanı güncellemeleri (Supabase > SQL Editor'de çalıştırılır). `supabase/eski/` içindekiler 4 Kasım 2026'da silinen eski yatlara ait, yeniden çalıştırılmamalı.
- `mobil/` – App Store ve Google Play uygulaması (siteyi uygulama kabuğunda açar). Derleme: GitHub › Actions › "Mobil uygulama".
- `ai-office/` – ayrı bir uygulama, sitenin derlemesine dahil değildir (ayrıntı: `ai-office/README.md`).

## Ortam değişkenleri (Vercel)

`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (yalnızca sunucuda, gizli kalmalı), `NEXT_PUBLIC_SITE_URL`. Örnek: `.env.example`.

## Yerelde çalıştırma

```
npm install
npm run dev
```
