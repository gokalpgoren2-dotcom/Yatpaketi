import type { Metadata } from "next";
import { HomeView } from "@/views/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { getContact } from "@/lib/content";
import { orgLd } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Yacht Charter Turkey | Gulet Charter in Göcek, Fethiye, Bodrum | Yatpaketi" },
  description: "Discover Türkiye's most beautiful bays on a gulet, motor yacht, catamaran or sailing yacht. Send your blue voyage reservation request.",
  alternates: { canonical: "/en", languages: { tr: "/", en: "/en", ru: "/ru" } },
  openGraph: { type: "website", siteName: "yatpaketi", locale: "en_GB" },
};

export default async function HomeEn() {
  const contact = await getContact();
  return (
    <>
      <JsonLd data={orgLd(contact, "en")} />
      <HomeView lang="en" />
    </>
  );
}
