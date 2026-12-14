"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X, Mail, MapPin, Phone } from "lucide-react";
import { API_BASE_URL } from "@/config/api";

interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  client: string;
  year: number | null;
  service: string;
  summary: string;
  coverUrl: string | null;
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

const NAV = [
  { label: "Tentang Kami", href: "/#about" },
  { label: "Produk & Layanan", href: "/#services" },
  { label: "Portofolio", href: "/portofolio", active: true },
  { label: "Mitra & Klien", href: "/#clients" },
  { label: "Artikel & Berita", href: "/articles" },
];

export default function PortfolioListClient() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState<{ companyName?: string; logoUrl?: string; address?: string; email?: string; phone?: string; whatsapp?: string }>({});
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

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
        setProjects(Array.isArray(data) ? data : []);
      })
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-3">
            <Link href="/" className="flex items-center gap-2.5 shrink min-w-0">
              {profile.logoUrl ? (
                <img
                  src={profile.logoUrl}
                  alt={profile.companyName || "Logo"}
                  className="h-9 w-auto max-w-[112px] object-contain rounded-lg bg-white border border-slate-200 p-0.5 shrink-0"
                />
              ) : (
                <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-800 to-[#700020] text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                  AK
                </span>
              )}
              <span className="leading-tight min-w-0">
                <span className="block text-sm font-extrabold text-slate-900 truncate">
                  {profile.companyName || "PT AL Karim Jaya Abadi"}
                </span>
                <span className="block text-[9px] font-bold uppercase tracking-widest text-rose-800 truncate">
                  Konsultan IT · Manpower · BPO
                </span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    item.active
                      ? "text-rose-800 bg-rose-50"
                      : "text-slate-700 hover:text-rose-800 hover:bg-rose-50/70"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/#contact"
                className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-rose-700 via-rose-800 to-[#700020] shadow-md shadow-rose-950/20"
              >
                Konsultasi Proyek
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-9 h-9 rounded-full bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-center"
                aria-label={menuOpen ? "Tutup Navigasi" : "Buka Navigasi"}
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div
            className={`grid lg:hidden transition-all duration-300 ease-in-out ${
              menuOpen
                ? "grid-rows-[1fr] opacity-100 pb-3"
                : "grid-rows-[0fr] opacity-0 pb-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold ${
                    item.active ? "text-rose-800 bg-rose-50" : "text-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 px-3 py-2 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-rose-700 to-[#700020] text-center"
              >
                Konsultasi Proyek
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold mb-3 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-800" />
              <span>PORTOFOLIO PROYEK</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Proyek yang Sudah Kami Kerjakan
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              Website dan sistem yang kami bangun untuk klien, serta produk digital yang kami
              kembangkan sendiri.
            </p>
          </div>

          {loading ? (
            <p className="text-center text-slate-500">Memuat proyek…</p>
          ) : projects.length === 0 ? (
            <div className="text-center text-slate-600">
              <p className="text-lg font-semibold text-slate-900 mb-2">Belum ada proyek</p>
              <p>Proyek yang ditampilkan akan muncul di halaman ini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {projects.map((project, idx) => {
                const isWide = projects.length % 3 === 1 && idx === projects.length - 1;
                return (
                  <Link
                    key={project.id}
                    href={`/portofolio/${project.slug}`}
                    className={`group bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-rose-300/80 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col ${
                      isWide ? "sm:col-span-2 lg:col-span-3 lg:flex-row" : ""
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden aspect-[16/10] ${
                        isWide ? "lg:aspect-auto lg:w-[46%] lg:min-h-[260px] shrink-0" : ""
                      }`}
                    >
                      {project.coverUrl ? (
                        <img
                          src={project.coverUrl}
                          alt={project.title}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-rose-950 to-slate-900 flex items-center justify-center">
                          <span className="text-white/90 text-5xl font-extrabold tracking-widest">
                            {projectInitials(project.client, project.title)}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 to-transparent" />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-rose-900 text-[10.5px] font-extrabold uppercase tracking-wider shadow-xs">
                        {project.service}
                      </span>
                      {project.year && (
                        <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-slate-950/55 border border-white/25 text-white text-[11px] font-bold">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <span className="text-[10.5px] font-extrabold uppercase tracking-widest text-rose-800">
                        {project.client}
                      </span>
                      <h2 className="mt-2 text-lg font-extrabold text-slate-900 tracking-tight leading-snug group-hover:text-rose-800 transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-extrabold text-rose-800">Lihat detail</span>
                        <span className="w-7 h-7 rounded-full border border-rose-200 bg-rose-50 text-rose-800 flex items-center justify-center group-hover:bg-rose-800 group-hover:text-white group-hover:border-rose-800 transition-all">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              {profile.companyName || "PT AL Karim Jaya Abadi"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Konsultan IT, penyedia tenaga kerja, dan Business Process Outsourcing.
            </p>
            <Link href="/" className="mt-3 inline-block text-xs font-semibold text-rose-800 hover:text-rose-900">
              Kembali ke Beranda
            </Link>
          </div>
          <div className="space-y-2.5 text-xs text-slate-600">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">Kantor &amp; Kontak Resmi</p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-rose-800 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{profile.address || "Rukan Graha Kencana Blok A, Jl. Perjuangan No. 88, Kebon Jeruk, Jakarta Barat"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-rose-800 shrink-0" />
              <a href={`mailto:${profile.email || "ptalkarimjayaabadi@gmail.com"}`} className="hover:text-rose-800 transition-colors">{profile.email || "ptalkarimjayaabadi@gmail.com"}</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-rose-800 shrink-0" />
              <span>{profile.phone || "0823-2222-1986"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-rose-800 shrink-0" />
              <a href={`https://wa.me/${(profile.whatsapp || "+62 823-2222-1986").replace(/\D/g, "")}`} className="hover:text-rose-800 transition-colors">
                WhatsApp {profile.whatsapp || "+62 823-2222-1986"}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-slate-500">
            © {year} {profile.companyName || "PT AL Karim Jaya Abadi"}. Hak Cipta Dilindungi Undang-Undang.
          </div>
        </div>
      </footer>
    </div>
  );
}
