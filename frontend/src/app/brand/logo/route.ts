import { API_BASE_URL } from "@/config/api";

/**
 * URL logo resmi di domain sendiri, dipakai og:image dan data terstruktur
 * Organization. Isinya selalu logo yang sekarang tersimpan di CMS, jadi logo
 * bisa diganti lewat CMS tanpa mengubah kode.
 */
export async function GET() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/company-profile/logo`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return new Response("Logo belum tersedia", { status: 404 });
    }
    const body = await res.arrayBuffer();
    return new Response(body, {
      headers: {
        "Content-Type": res.headers.get("content-type") || "image/png",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return new Response("Logo tidak tersedia", { status: 502 });
  }
}
