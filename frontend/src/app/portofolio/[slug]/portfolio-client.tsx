"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE_URL } from "@/config/api";
import { ArrowLeft, ArrowRight, Building2, ExternalLink, ShieldCheck, Mail, MapPin, Phone } from "lucide-react";

interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  client: string;
  year: number | null;
  service: string;
  summary: string;
  body: string | null;
  coverUrl: string | null;
  galleryUrls: string[];
  linkUrl: string | null;
}

function projectInitials(client?: string, title?: string): string {
  const source = (client || title || "").trim();
  if (!source) return "PR";
  const words = source
    .split(/\s+/)
    .flatMap((word) => word.split(/(?=[A-Z])/))
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return "PR";
}

export default function PortfolioDetailClient({ project }: { project: PortfolioProject }) {
  const [others, setOthers] = useState<PortfolioProject[]>([]);
  const [profile, setProfile] = useState<{ companyName?: string; logoUrl?: string; address?: string; email?: string; phone?: string; whatsapp?: string }>({});

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/company-profile`)
      .then((r) => r.json())
      .then((data) => {
        if (data) setProfile({ companyName: data.companyName, logoUrl: data.logoUrl });
      })
      .catch(() => setProfile({}));

    fetch(`${API_BASE_URL}/api/portfolio`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setOthers(data.filter((item: PortfolioProject) => item.slug !== project.slug).slice(0, 3));
        }
      })
      .catch(() => setOthers([]));
  }, [project.slug]);

  const initials = projectInitials(project.client, project.title);

  const paragraphs = (project.body || project.summary || "")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* HEADER RINGKAS */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            {profile.logoUrl ? (
              <img
                src={profile.logoUrl}
                alt={profile.companyName || "Logo"}
                className="h-9 w-auto max-w-[104px] object-contain rounded-lg bg-white border border-slate-200 p-0.5 shrink-0"
              />
            ) : (
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-800 to-rose-950 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                AK
              </span>
            )}
            <span className="leading-tight min-w-0">
              <span className="block text-[13px] font-extrabold text-slate-900 truncate">
                {profile.companyName || "PT AL KARIM JAYA ABADI"}
              </span>
              <span className="block text-[9.5px] font-bold uppercase tracking-widest text-slate-400 truncate">
                Konsultan IT &middot; Manpower &middot; BPO
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/#portofolio"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-rose-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Portofolio
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-800 text-white text-xs font-bold hover:bg-rose-900 transition-colors"
            >
              Konsultasi Proyek
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* BREADCRUMB */}
        <nav className="pt-6 text-[11.5px] font-semibold text-slate-500 flex flex-wrap items-center gap-1.5">
          <Link href="/" className="hover:text-rose-800">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/#portofolio" className="hover:text-rose-800">
            Portofolio
          </Link>
          <span>/</span>
          <span className="text-slate-900">{project.title}</span>
        </nav>

        {/* JUDUL & META */}
        <div className="pt-6 pb-8 border-b border-slate-200">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-extrabold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-800" />
            {project.service}
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.12] max-w-4xl">
            {project.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-[12.5px] font-bold text-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Klien</span>
              {project.client}
            </span>
            {project.year && (
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-[12.5px] font-bold text-slate-700">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tahun</span>
                {project.year}
              </span>
            )}
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-[12.5px] font-bold text-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Layanan</span>
              {project.service}
            </span>
          </div>
        </div>

        {/* FOTO UTAMA */}
        <div className="mt-8 rounded-3xl overflow-hidden border border-slate-200 bg-slate-50">
          {project.coverUrl ? (
            <img
              src={project.coverUrl}
              alt={project.title}
              className="w-full h-auto max-h-[560px] object-cover object-top"
            />
          ) : (
            <div className="aspect-[21/9] bg-gradient-to-tr from-slate-950 via-rose-950 to-slate-900 flex items-center justify-center">
              <span className="text-white/90 text-6xl font-extrabold tracking-widest">{initials || "AK"}</span>
            </div>
          )}
        </div>

        {/* ISI & RINGKASAN */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Tentang proyek</h2>
            <div className="mt-3 space-y-4">
              {paragraphs.map((chunk, idx) => (
                <p key={idx} className="text-[15px] leading-[1.8] text-slate-600 whitespace-pre-line">
                  {chunk}
                </p>
              ))}
            </div>

            {project.galleryUrls && project.galleryUrls.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-extrabold text-slate-900 tracking-tight">Foto proyek</h2>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.galleryUrls.map((url, idx) => (
                    <img
                      key={`${url}-${idx}`}
                      src={url}
                      alt={`${project.title} ${idx + 1}`}
                      loading="lazy"
                      className="w-full rounded-2xl border border-slate-200 object-cover"
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <aside className="bg-slate-50 border border-slate-200 rounded-3xl p-6 self-start">
            <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">
              Ringkasan Proyek
            </h3>
            <dl className="mt-4 divide-y divide-slate-200">
              <div className="flex items-start justify-between gap-3 py-3">
                <dt className="text-[13px] text-slate-500 font-semibold">Klien</dt>
                <dd className="text-[13px] font-extrabold text-slate-900 text-right">{project.client}</dd>
              </div>
              {project.year && (
                <div className="flex items-start justify-between gap-3 py-3">
                  <dt className="text-[13px] text-slate-500 font-semibold">Tahun</dt>
                  <dd className="text-[13px] font-extrabold text-slate-900">{project.year}</dd>
                </div>
              )}
              <div className="flex items-start justify-between gap-3 py-3">
                <dt className="text-[13px] text-slate-500 font-semibold">Jenis layanan</dt>
                <dd className="text-[13px] font-extrabold text-slate-900 text-right">{project.service}</dd>
              </div>
              {project.linkUrl && (
                <div className="flex items-start justify-between gap-3 py-3">
                  <dt className="text-[13px] text-slate-500 font-semibold">Tautan</dt>
                  <dd className="text-[13px] font-extrabold text-right">
                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-rose-800 hover:text-rose-900"
                    >
                      Buka website
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <Link
              href="/#contact"
              className="mt-5 flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-rose-800 text-white text-[12.5px] font-extrabold hover:bg-rose-900 transition-colors"
            >
              Diskusikan Proyek Serupa
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              Rincian proyek dapat berubah sesuai kesepakatan dengan klien.
            </p>
          </aside>
        </div>

        {/* PROYEK LAIN */}
        {others.length > 0 && (
          <section className="mt-16 pt-10 border-t border-slate-200">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Portofolio lainnya</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/portofolio/${item.slug}`}
                  className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-rose-300 transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    {item.coverUrl ? (
                      <img
                        src={item.coverUrl}
                        alt={item.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-rose-950 to-slate-900 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-white/60" />
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-rose-800">
                      {item.client}
                    </span>
                    <h3 className="mt-1.5 text-[15px] font-extrabold text-slate-900 leading-snug group-hover:text-rose-800 transition-colors">
                      {item.title}
                    </h3>
                    <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-rose-800">
                      Lihat detail
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="bg-[#0b0f17] text-slate-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="text-sm font-extrabold text-white">
              {profile.companyName || "PT AL Karim Jaya Abadi"}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Konsultan IT, penyedia tenaga kerja, dan Business Process Outsourcing.
            </p>
            <Link href="/#portofolio" className="mt-3 inline-block text-xs font-semibold text-rose-400 hover:text-white transition-colors">
              Lihat semua portofolio
            </Link>
          </div>
          <div className="space-y-2.5 text-xs text-slate-400">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">Kantor &amp; Kontak Resmi</p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{profile.address || "Rukan Graha Kencana Blok A, Jl. Perjuangan No. 88, Kebon Jeruk, Jakarta Barat"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-rose-400 shrink-0" />
              <a href={`mailto:${profile.email || "ptalkarimjayaabadi@gmail.com"}`} className="hover:text-white transition-colors">{profile.email || "ptalkarimjayaabadi@gmail.com"}</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{profile.phone || "0823-2222-1986"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-rose-400 shrink-0" />
              <a href={`https://wa.me/${(profile.whatsapp || "+62 823-2222-1986").replace(/\D/g, "")}`} className="hover:text-white transition-colors">
                WhatsApp {profile.whatsapp || "+62 823-2222-1986"}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-[11.5px] text-slate-500">
            © {new Date().getFullYear()} {profile.companyName || "PT AL Karim Jaya Abadi"}. Hak Cipta Dilindungi Undang-Undang.
          </div>
        </div>
      </footer>
    </div>
  );
}
