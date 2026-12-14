import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { API_BASE_URL } from "@/config/api";
import { getLayananDetail, layananSlugs, matchProduct } from "@/content/layanan-detail";

const SITE = "https://www.ptalkarimjayaabadi.com";

type Product = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  shortDesc?: string | null;
  status?: string;
};

type Props = { params: Promise<{ slug: string }> };

async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/products`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

type CompanyProfile = {
  companyName?: string;
  address?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
};

async function fetchProfile(): Promise<CompanyProfile | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/company-profile`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data[0] ?? null : data;
  } catch {
    return null;
  }
}

async function fetchProduct(slug: string): Promise<Product | null> {
  const products = await fetchProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = getLayananDetail(slug);
  const detailEntry = getLayananDetail(slug);
  const product = detailEntry
    ? matchProduct(detailEntry, await fetchProducts(), slug)
    : await fetchProduct(slug);
  const name = product?.name ?? slug;
  if (!detail) {
    return { title: "Layanan", alternates: { canonical: `/layanan/${slug}` } };
  }
  const description =
    product?.description || detail.lead;
  const canonical = `/layanan/${slug}`;
  return {
    title: `${name} | PT Al Karim Jaya Abadi`,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${name} | PT Al Karim Jaya Abadi`,
      description,
      url: `${SITE}${canonical}`,
      siteName: "PT Al Karim Jaya Abadi",
      locale: "id_ID",
      type: "website",
    },
  };
}

async function LayananBody({ params }: Props) {
  const { slug } = await params;
  const detail = getLayananDetail(slug);
  if (!detail) notFound();
  const products = await fetchProducts();
  const profile = await fetchProfile();
  const product = matchProduct(detail, products, slug);
  const name = product?.name ?? "Layanan";
  const otherServices = layananSlugs()
    .filter((s) => s !== slug)
    .map((s) => {
      const entry = getLayananDetail(s);
      const p = entry ? matchProduct(entry, products, s) : null;
      return { slug: s, name: p?.name ?? s.replace(/-/g, " ") };
    });
  const canonical = `${SITE}/layanan/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: product?.description ?? detail.lead,
    serviceType: name,
    url: canonical,
    areaServed: { "@type": "Country", name: "Indonesia" },
    provider: {
      "@type": "Organization",
      name: "PT Al Karim Jaya Abadi",
      url: SITE,
      logo: `${SITE}/brand/logo`,
      telephone: "0823-2222-1986",
      email: "ptalkarimjayaabadi@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rukan Graha Kencana Blok A, Jl. Perjuangan No. 88",
        addressLocality: "Kebon Jeruk, Jakarta Barat",
        addressRegion: "DKI Jakarta",
        addressCountry: "ID",
      },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-900 to-[#4d0016] text-white flex items-center justify-center text-xs font-extrabold tracking-widest">
              AK
            </span>
            <span className="hidden sm:block leading-tight">
              <span className="block text-sm font-extrabold text-slate-900">
                PT AL Karim Jaya Abadi
              </span>
              <span className="block text-[9.5px] font-bold uppercase tracking-[0.13em] text-slate-500">
                Konsultan IT, Penyedia Tenaga Kerja, dan BPO
              </span>
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <Link href="/" className="hover:text-rose-800 transition-colors">Beranda</Link>
            <Link href="/#services" className="text-rose-800">Layanan</Link>
            <Link href="/portofolio" className="hover:text-rose-800 transition-colors">Portofolio</Link>
            <Link href="/articles" className="hover:text-rose-800 transition-colors">Artikel</Link>
          </nav>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-800 to-[#700020] px-4 py-2.5 text-xs font-extrabold text-white shrink-0"
          >
            Konsultasi Solusi
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="hover:text-rose-800">Beranda</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/#services" className="hover:text-rose-800">Layanan</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="font-semibold text-rose-800">{name}</span>
      </nav>

      <section className="bg-gradient-to-b from-white to-rose-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.09em] text-rose-800">
            Layanan
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12]">
            {name}
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600 leading-relaxed">
            {detail.lead}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-800 to-[#700020] px-6 py-3.5 text-sm font-extrabold text-white"
            >
              Konsultasi Solusi
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-5 py-3.5 text-sm font-extrabold text-rose-800"
            >
              Baca artikel terkait
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
            {detail.glance.map((g) => (
              <div key={g.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <span className="block text-xs font-extrabold text-slate-900">{g.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{g.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="max-w-4xl space-y-10">
          {detail.blocks.map((block) => {
            if (block.kind === "cards") {
              return (
                <section key={block.title}>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{block.title}</h2>
                  {block.intro ? (
                    <p className="mt-2 text-sm text-slate-600">{block.intro}</p>
                  ) : null}
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {block.cards.map((card) => (
                      <div
                        key={card.title}
                        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                      >
                        {card.tag ? (
                          <span className="inline-block rounded-full border border-rose-100 bg-rose-50 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-rose-800">
                            {card.tag}
                          </span>
                        ) : null}
                        <h3 className="mt-3 text-base font-extrabold">{card.title}</h3>
                        {card.body ? (
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.body}</p>
                        ) : null}
                        {card.items ? (
                          <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                            {card.items.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-800 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (block.kind === "checks") {
              return (
                <section key={block.title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{block.title}</h2>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            }

            if (block.kind === "steps") {
              return (
                <section key={block.title}>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{block.title}</h2>
                  <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {block.items.map((item, i) => (
                      <li key={item} className="rounded-2xl border border-slate-200 bg-white p-5">
                        <span className="inline-flex w-7 h-7 items-center justify-center rounded-lg bg-[#700020] text-xs font-extrabold text-white">
                          {i + 1}
                        </span>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            }

            if (block.kind === "callout") {
              return (
                <section
                  key={block.body}
                  className="rounded-2xl border-l-4 border-[#700020] bg-white p-5 sm:p-6"
                >
                  {block.title ? (
                    <h2 className="text-base font-extrabold flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-rose-800" />
                      {block.title}
                    </h2>
                  ) : null}
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{block.body}</p>
                </section>
              );
            }

            return (
              <section key={block.title}>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{block.title}</h2>
                <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  {block.items.map((item) => (
                    <details key={item.q} className="group px-5 py-4">
                      <summary className="cursor-pointer list-none text-sm font-bold text-slate-900">
                        {item.q}
                      </summary>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}

          {detail.relatedArticles && detail.relatedArticles.length > 0 ? (
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">Artikel terkait</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {detail.relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/articles/${art.slug}`}
                    className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-rose-300 transition-colors"
                  >
                    <span className="text-[10.5px] font-extrabold uppercase tracking-[0.07em] text-rose-800">
                      Wawasan Bisnis
                    </span>
                    <span className="mt-2 block text-sm font-bold leading-snug text-slate-900">
                      {art.title}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <section className="rounded-3xl bg-gradient-to-r from-[#4d0016] to-rose-900 px-6 py-8 sm:px-8 sm:py-10 text-white flex flex-col sm:flex-row sm:items-center gap-5 sm:justify-between">
            <div>
              <p className="text-lg font-extrabold">Butuh layanan ini untuk perusahaan Anda?</p>
              <p className="mt-1 text-sm text-rose-100">
                Kirim kebutuhan Anda, kami balas dengan penjelasan dan langkah berikutnya.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#700020] shrink-0"
            >
              Konsultasi Solusi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          <nav className="pt-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
              Layanan lain
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/layanan/${s.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-rose-300 hover:text-rose-800 transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              {profile?.companyName || "PT AL Karim Jaya Abadi"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Konsultan IT, penyedia tenaga kerja, dan Business Process Outsourcing.
            </p>
          </div>
          <div className="space-y-2.5 text-xs text-slate-600">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
              Kantor &amp; Kontak Resmi
            </p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-rose-800 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                {profile?.address ||
                  "Rukan Graha Kencana Blok A, Jl. Perjuangan No. 88, Kebon Jeruk, Jakarta Barat"}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-rose-800 shrink-0" />
              <a
                href={`mailto:${profile?.email || "ptalkarimjayaabadi@gmail.com"}`}
                className="hover:text-rose-800 transition-colors"
              >
                {profile?.email || "ptalkarimjayaabadi@gmail.com"}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-rose-800 shrink-0" />
              <span>{profile?.phone || "0823-2222-1986"}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                WhatsApp Resmi
              </span>
              <a
                href={`https://wa.me/${(profile?.whatsapp || "+62 823-2222-1986").replace(/\D/g, "")}`}
                className="text-[11px] font-bold text-rose-800 hover:underline"
              >
                {(profile?.whatsapp || "+62 823-2222-1986")}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {profile?.companyName || "PT AL Karim Jaya Abadi"}. Hak Cipta Dilindungi Undang-Undang.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function LayananDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white">
          <div className="max-w-3xl mx-auto px-6 py-24 text-center text-slate-500">
            Memuat layanan...
          </div>
        </main>
      }
    >
      <LayananBody params={params} />
    </Suspense>
  );
}
