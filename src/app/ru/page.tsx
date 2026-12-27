import type { Metadata } from "next";
import { HomeView } from "@/views/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { getContact } from "@/lib/content";
import { orgLd } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Аренда яхт и гулетов в Турции | Гёджек, Фетхие, Бодрум | Yatpaketi" },
  description: "Откройте красивейшие бухты Турции на гулете, моторной яхте, катамаране или парусной яхте. Отправьте запрос на голубой круиз.",
  alternates: { canonical: "/ru", languages: { tr: "/", en: "/en", ru: "/ru" } },
  openGraph: { type: "website", siteName: "yatpaketi", locale: "ru_RU" },
};

export default async function HomeRu() {
  const contact = await getContact();
  return (
    <>
      <JsonLd data={orgLd(contact, "ru")} />
      <HomeView lang="ru" />
    </>
  );
}
