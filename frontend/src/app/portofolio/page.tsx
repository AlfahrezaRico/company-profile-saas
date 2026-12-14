import type { Metadata } from "next";
import PortfolioListClient from "./portfolio-list-client";

export const metadata: Metadata = {
  title: "Portofolio Proyek",
  description:
    "Proyek dan produk digital yang sudah dikerjakan PT Al Karim Jaya Abadi: website komunitas, towing dan logistik, properti, transaksi digital, aplikasi kasir, hingga sistem manajemen koperasi.",
  alternates: {
    canonical: "/portofolio",
  },
  openGraph: {
    title: "Portofolio Proyek",
    description:
      "Proyek dan produk digital yang sudah dikerjakan PT Al Karim Jaya Abadi.",
    url: "https://www.ptalkarimjayaabadi.com/portofolio",
    siteName: "PT Al Karim Jaya Abadi",
    locale: "id_ID",
    type: "website",
  },
};

export default function PortfolioListPage() {
  return <PortfolioListClient />;
}
