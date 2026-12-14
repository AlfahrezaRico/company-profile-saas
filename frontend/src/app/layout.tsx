import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://www.ptalkarimjayaabadi.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ptalkarimjayaabadi.com"),
  title: {
    default: "PT Al Karim Jaya Abadi - Konsultan IT, Manpower Outsourcing, dan BPO",
    template: "%s | PT Al Karim Jaya Abadi",
  },
  description:
    "PT Al Karim Jaya Abadi adalah perusahaan yang bergerak di bidang konsultasi IT, penyediaan tenaga kerja (manpower outsourcing), dan Business Process Outsourcing (BPO).",
  keywords: [
    "PT Al Karim Jaya Abadi",
    "Konsultan IT Indonesia",
    "Penyediaan Tenaga Kerja",
    "Manpower Outsourcing",
    "Business Process Outsourcing",
    "BPO Indonesia",
    "Transformasi Digital",
  ],
  authors: [{ name: "PT Al Karim Jaya Abadi", url: "https://www.ptalkarimjayaabadi.com" }],
  creator: "PT Al Karim Jaya Abadi",
  publisher: "PT Al Karim Jaya Abadi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PT Al Karim Jaya Abadi - Konsultan IT, Manpower Outsourcing, dan BPO",
    description:
      "PT Al Karim Jaya Abadi adalah perusahaan yang bergerak di bidang konsultasi IT, penyediaan tenaga kerja (manpower outsourcing), dan Business Process Outsourcing (BPO).",
    url: "https://www.ptalkarimjayaabadi.com",
    siteName: "PT Al Karim Jaya Abadi",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-al-karim.jpg",
        width: 1200,
        height: 630,
        alt: "PT Al Karim Jaya Abadi - Konsultan IT, Manpower Outsourcing, dan BPO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Al Karim Jaya Abadi - Konsultan IT, Manpower Outsourcing, dan BPO",
    description:
      "PT Al Karim Jaya Abadi adalah perusahaan yang bergerak di bidang konsultasi IT, penyediaan tenaga kerja (manpower outsourcing), dan Business Process Outsourcing (BPO).",
    images: ["/og-al-karim.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: "PT Al Karim Jaya Abadi",
        alternateName: "Al Karim Jaya Abadi",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/brand/logo#logo`,
          url: `${SITE_URL}/brand/logo`,
          contentUrl: `${SITE_URL}/brand/logo`,
          caption: "Logo PT Al Karim Jaya Abadi",
        },
        image: { "@id": `${SITE_URL}/brand/logo#logo` },
        description:
          "PT Al Karim Jaya Abadi adalah perusahaan yang bergerak di bidang konsultasi IT, penyediaan tenaga kerja (manpower outsourcing), dan Business Process Outsourcing (BPO).",
        telephone: "0823-2222-1986",
        email: "ptalkarimjayaabadi@gmail.com",
        address: {
          "@type": "PostalAddress",
          // Persis seperti yang tersimpan di CMS (keterangan langsung dari klien).
          streetAddress:
            "Rukan Graha Kencana, Blok A, Jl. Perjuangan No. 88, Desa/Kelurahan Kebon Jeruk, Kec. Kebon Jeruk, Kota Adm. Jakarta Barat, Provinsi DKI Jakarta",
          addressCountry: "ID",
        },
        areaServed: { "@type": "Country", name: "Indonesia" },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "0823-2222-1986",
            email: "ptalkarimjayaabadi@gmail.com",
            contactType: "sales",
            availableLanguage: ["id", "en"],
            areaServed: "ID",
          },
        ],
        knowsAbout: [
          "Konsultasi IT",
          "Penyaluran tenaga kerja",
          "Manpower outsourcing",
          "Deskcollection agent",
          "Business Process Outsourcing",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "PT Al Karim Jaya Abadi",
        inLanguage: "id-ID",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#layanan-tenaga-kerja`,
        name: "Penyaluran Tenaga Kerja (Manpower Outsourcing)",
        serviceType: "Penyaluran tenaga kerja dan manpower outsourcing",
        description:
          "Penyediaan tenaga kerja sesuai posisi dan kualifikasi yang dibutuhkan perusahaan, termasuk penyaluran Deskcollection Agent dan Senior beserta pengelolaan administrasinya.",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Indonesia" },
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#layanan-bpo`,
        name: "Business Process Outsourcing (BPO)",
        serviceType: "Business process outsourcing",
        description:
          "Pengelolaan proses bisnis rutin perusahaan seperti layanan pelanggan dan administrasi, dengan laporan berkala.",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Indonesia" },
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#layanan-konsultasi-it`,
        name: "Konsultasi IT",
        serviceType: "Konsultasi teknologi informasi",
        description:
          "Penilaian sistem yang berjalan, penyusunan rencana, dan pendampingan penerapan solusi teknologi sesuai kebutuhan dan anggaran perusahaan.",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Indonesia" },
      },
    ],
  };

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
