import type { Metadata } from "next";
import ArticlesClient from "./articles-client";

export const metadata: Metadata = {
  title: "Artikel & Wawasan",
  description:
    "Artikel dan wawasan seputar konsultan IT, penyediaan tenaga kerja (manpower outsourcing), dan Business Process Outsourcing (BPO) dari PT Al Karim Jaya Abadi.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "Artikel & Wawasan",
    description:
      "Artikel dan wawasan seputar konsultan IT, penyediaan tenaga kerja (manpower outsourcing), dan Business Process Outsourcing (BPO) dari PT Al Karim Jaya Abadi.",
    url: "https://www.ptalkarimjayaabadi.com/articles",
    siteName: "PT Al Karim Jaya Abadi",
    locale: "id_ID",
    type: "website",
  },
};

export default function ArticlesPage() {
  return <ArticlesClient />;
}
