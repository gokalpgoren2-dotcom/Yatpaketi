import type { Metadata, Viewport } from "next";
import { Inter, Urbanist } from "next/font/google";
import "./globals.css";
import { MobileBar } from "@/components/MobileBar";
import { PhotoGuard } from "@/components/PhotoGuard";

// Tüm başlıklar için Gilroy Bold'a en yakın ücretsiz font.
const headline = Urbanist({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700", "800"], variable: "--font-urbanist" });
const sans = Inter({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-inter" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yatpaketi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "yatpaketi | Yat ve Tekne Kiralama", template: "%s | yatpaketi" },
  description:
    "Türkiye'nin en özel koylarını gulet, motoryat, katamaran ve yelkenli seçenekleriyle keşfedin. Mavi yolculuk için rezervasyon talebi oluşturun.",
  // Her sayfa kendi canonical adresini verir; burada genel bir adres verilmez (yoksa alt sayfalar ana sayfayı gösterirdi).
  openGraph: { type: "website", siteName: "yatpaketi", locale: "tr_TR" },
  // iPhone'da "Ana Ekrana Ekle" ile adres çubuğu olmadan, uygulama gibi açılır.
  appleWebApp: { capable: true, title: "Yatpaketi", statusBarStyle: "default" },
  // Google Search Console doğrulaması (yatpaketi.com sahipliği)
  verification: { google: "k0sdAkoubnEjmbP4ufPesp8Q0T6J-x96EgvtsLUSob0" },
};

export const viewport: Viewport = { themeColor: "#06264b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${sans.variable} ${headline.variable}`}>
      <body className="pb-16 lg:pb-0">
        {/* İngilizce ve Rusça sayfalarda sayfa dilini doğru bildirir (arama motorları ve ekran okuyucular için). */}
        <script dangerouslySetInnerHTML={{ __html: "(function(){var m=location.pathname.match(/^\\/(en|ru)(\\/|$)/);if(m)document.documentElement.lang=m[1]})()" }} />
        {children}
        <MobileBar />
        <PhotoGuard />
      </body>
    </html>
  );
}
