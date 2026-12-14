"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { API_BASE_URL } from "@/config/api";
import PortfolioDetailClient from "./portfolio-client";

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

export default function PortfolioRoute({ slug }: { slug: string }) {
  const [project, setProject] = useState<PortfolioProject | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE_URL}/api/portfolio/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!alive) return;
        if (data && data.slug) {
          setProject(data as PortfolioProject);
          setState("ready");
        } else {
          setState("missing");
        }
      })
      .catch(() => {
        if (alive) setState("missing");
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (state === "ready" && project) {
    return <PortfolioDetailClient project={project} />;
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        {state === "loading" ? (
          <p className="text-slate-500">Memuat proyek…</p>
        ) : (
          <>
            <h1 className="text-2xl font-semibold text-slate-900 mb-3">Proyek tidak ditemukan</h1>
            <p className="text-slate-600 mb-8">
              Proyek yang Anda cari tidak tersedia atau sudah tidak ditampilkan.
            </p>
            <Link
              href="/#portofolio"
              className="inline-flex items-center gap-2 text-rose-700 hover:text-rose-800 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke portofolio
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
