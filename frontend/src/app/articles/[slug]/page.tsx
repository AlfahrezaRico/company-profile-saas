import type { Metadata } from "next";
import { API_BASE_URL } from "@/config/api";
import ArticleClient from "./article-client";

interface ArticleMeta {
  title?: string;
  excerpt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  thumbnailUrl?: string | null;
}

type Props = { params: Promise<{ slug: string }> };

async function fetchArticleForMeta(slug: string): Promise<ArticleMeta | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/articles/${encodeURIComponent(slug)}`,
      { next: { revalidate: 300 } },
    );
    if (!res.ok) return null;
    return (await res.json()) as ArticleMeta;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `/articles/${slug}`;
  const article = await fetchArticleForMeta(slug);

  if (!article) {
    return {
      title: "Artikel & Wawasan",
      alternates: { canonical },
    };
  }

  const description =
    article.metaDescription || article.excerpt || undefined;
  const ogTitle = article.metaTitle || article.title;
  const imageUrl =
    article.thumbnailUrl && article.thumbnailUrl.startsWith("http")
      ? article.thumbnailUrl
      : undefined;

  return {
    title: article.metaTitle
      ? { absolute: article.metaTitle }
      : article.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: ogTitle,
      description,
      url: `https://www.ptalkarimjayaabadi.com${canonical}`,
      siteName: "PT Al Karim Jaya Abadi",
      locale: "id_ID",
      type: "article",
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}

export default function ArticlePage() {
  return <ArticleClient />;
}
