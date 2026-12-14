import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { API_BASE_URL } from "@/config/api";
import PortfolioDetailClient from "./portfolio-client";

interface PortfolioMeta {
  title: string;
  slug: string;
  client: string;
  year: number | null;
  service: string;
  summary: string;
  coverUrl: string | null;
}

type Props = { params: Promise<{ slug: string }> };

async function fetchProject(slug: string): Promise<any | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/portfolio/${encodeURIComponent(slug)}`,
      { next: { revalidate: 300 } },
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `/portofolio/${slug}`;
  const project = (await fetchProject(slug)) as PortfolioMeta | null;

  if (!project) {
    return {
      title: "Portofolio Proyek",
      alternates: { canonical },
    };
  }

  const description = project.summary;
  const imageUrl =
    project.coverUrl && project.coverUrl.startsWith("http") ? project.coverUrl : undefined;

  return {
    title: project.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: project.title,
      description,
      url: `https://www.ptalkarimjayaabadi.com${canonical}`,
      siteName: "PT Al Karim Jaya Abadi",
      locale: "id_ID",
      type: "article",
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
    },
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await fetchProject(slug);
  if (!project) {
    notFound();
  }
  return <PortfolioDetailClient project={project} />;
}
