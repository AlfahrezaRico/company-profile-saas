export type LayananGlance = { label: string; value: string };

export type LayananCard = {
  tag?: string;
  title: string;
  body?: string;
  items?: string[];
};

export type LayananBlock =
  | { kind: "cards"; title: string; intro?: string; cards: LayananCard[] }
  | { kind: "checks"; title: string; items: string[] }
  | { kind: "steps"; title: string; items: string[] }
  | { kind: "callout"; title?: string; body: string }
  | { kind: "faq"; title: string; items: { q: string; a: string }[] };

export type LayananDetail = {
  slug: string;
  /** slug record produk di CMS saat ini (dipakai untuk mengambil nama/deskripsi) */
  cmsSlug: string;
  lead: string;
  glance: LayananGlance[];
  blocks: LayananBlock[];
  relatedArticles?: { title: string; slug: string }[];
};

/**
 * Isi halaman detail layanan.
 * Desk Collection memakai teks final yang sudah disetujui.
 * Empat layanan lain disusun hanya dari deskripsi yang ada di CMS.
 * Tidak ada angka, sertifikasi, nama klien, atau janji hasil di sini.
 */
export const layananDetail: Record<string, LayananDetail> = {
  "desk-collection": {
    slug: "desk-collection",
    cmsSlug: "desk-collection",
    lead:
      "Tenaga kerja penagihan piutang, siap ditempatkan. Kami menyalurkan Desk Collection Agent dan Desk Collection Senior yang disaring lebih dulu, bekerja di kantor Anda di bawah pengawasan harian tim Anda, sementara administrasi ketenagakerjaan ditangani kami.",
    glance: [
      { label: "Penempatan", value: "Di kantor Anda, diawasi tim Anda" },
      { label: "Posisi", value: "Desk Collection Agent dan Senior" },
      { label: "Administrasi", value: "Kontrak dan administrasi ditangani kami" },
    ],
    blocks: [
      {
        kind: "cards",
        title: "Layanan yang tersedia",
        intro: "Dua posisi yang bisa Anda minta, dengan pembagian kerja yang berbeda.",
        cards: [
          {
            tag: "Agent",
            title: "Desk Collection Agent",
            body:
              "Menghubungi nasabah yang menunggak melalui telepon, pesan, dan surel sesuai skrip serta ketentuan penagihan yang berlaku.",
            items: [
              "Mencatat hasil setiap kontak di sistem klien.",
              "Menyusun janji pembayaran dan memantau pemenuhannya.",
              "Melaporkan kendala kepada atasan.",
            ],
          },
          {
            tag: "Senior",
            title: "Desk Collection Senior",
            body:
              "Menangani akun besar dan kasus khusus, serta menjaga kualitas kerja tim.",
            items: [
              "Mendampingi dan menilai kualitas percakapan agent.",
              "Menyusun jadwal dan pembagian portofolio.",
              "Menyiapkan laporan harian dan mingguan untuk klien.",
              "Menjadi penghubung antara tim di lapangan dan pengawas klien.",
            ],
          },
        ],
      },
      {
        kind: "cards",
        title: "Kualifikasi yang kami saring",
        cards: [
          {
            title: "Desk Collection Agent",
            items: [
              "Pendidikan minimal SMA/SMK.",
              "Pengalaman di penagihan, layanan pelanggan, atau telemarketing menjadi nilai tambah.",
              "Komunikasi lisan jelas dan tenang menghadapi penolakan.",
              "Teliti mencatat, bersedia bekerja dengan target.",
              "Lulus pemeriksaan latar belakang.",
            ],
          },
          {
            title: "Desk Collection Senior",
            items: [
              "Pengalaman minimal dua tahun di penagihan atau collection.",
              "Pernah memimpin tim kecil.",
              "Memahami ketentuan penagihan yang berlaku.",
              "Mampu menyusun laporan.",
              "Bersedia bekerja dengan target dan jam kerja yang disepakati.",
            ],
          },
        ],
      },
      {
        kind: "checks",
        title: "Apa yang termasuk",
        items: [
          "Penyaringan kandidat: wawancara, uji komunikasi, verifikasi pengalaman, dan pemeriksaan latar belakang.",
          "Pengenalan aturan klien dan ketentuan penagihan sebelum kandidat mulai bekerja.",
          "Pengurusan kontrak kerja dan administrasi ketenagakerjaan.",
          "Pendampingan selama masa penempatan, termasuk penyiapan pengganti bila kandidat berhenti atau tidak sesuai.",
          "Pelaporan kehadiran dan status penempatan.",
          "Anda memilih sendiri kandidat yang akan bekerja di tim Anda.",
        ],
      },
      {
        kind: "steps",
        title: "Cara kerja sama",
        items: [
          "Anda mengirim kebutuhan: posisi, jumlah, lokasi penempatan, dan tanggal mulai.",
          "Kami mengajukan kualifikasi dan rentang biaya.",
          "Kami menyaring kandidat dan mengirim daftar pendek.",
          "Anda mewawancarai dan memilih kandidat.",
          "Kandidat menandatangani kontrak dan mengikuti pengenalan aturan sebelum mulai bekerja.",
          "Kami mendampingi masa penempatan dan menyiapkan pengganti bila diperlukan.",
        ],
      },
      {
        kind: "callout",
        title: "Kepatuhan",
        body:
          "Setiap agent bekerja mengikuti ketentuan penagihan yang berlaku dan aturan klien: batas waktu menghubungi, cara berbicara, dan kerahasiaan data nasabah. Pelanggaran aturan ditangani sebagai pelanggaran kerja.",
      },
      {
        kind: "faq",
        title: "Pertanyaan yang sering muncul",
        items: [
          {
            q: "Apakah agent bekerja di kantor kami?",
            a: "Ya. Agent ditempatkan di kantor Anda dan bekerja di bawah pengawasan harian tim Anda. Administrasi ketenagakerjaan ditangani kami.",
          },
          {
            q: "Siapa yang memilih kandidat?",
            a: "Anda. Kami menyaring dan mengirim daftar pendek, lalu Anda mewawancarai dan memutuskan.",
          },
          {
            q: "Bagaimana kalau kandidat berhenti?",
            a: "Kami mendampingi masa penempatan dan menyiapkan pengganti bila kandidat berhenti atau tidak sesuai.",
          },
        ],
      },
    ],
    relatedArticles: [
      {
        title:
          "Penyedia Deskcollection Agent dan Senior yang Perlu Dicek Sebelum Memilih Mitra",
        slug:
          "penyedia-deskcollection-agent-dan-senior-yang-perlu-dicek-sebelum-memilih-mitra",
      },
      {
        title: "Kualifikasi Deskcollection Agent dan Senior yang Dicari Perusahaan",
        slug: "kualifikasi-deskcollection-agent-dan-senior-yang-dicari-perusahaan",
      },
      {
        title: "Cara Mengajukan Permintaan Tenaga Kerja Deskcollection ke Penyedia",
        slug: "cara-mengajukan-permintaan-tenaga-kerja-deskcollection-ke-penyedia",
      },
    ],
  },

  "manpower-outsourcing": {
    slug: "manpower-outsourcing",
    cmsSlug: "ai-integration-data-analytics",
    lead:
      "Tenaga kerja siap pakai sesuai kebutuhan perusahaan. Kami menyediakan tenaga kerja sesuai posisi dan kualifikasi yang Anda butuhkan, termasuk penempatan di kantor Anda dengan administrasi ketenagakerjaan dari kami.",
    glance: [
      { label: "Penempatan", value: "Di kantor Anda" },
      { label: "Administrasi", value: "Ketenagakerjaan ditangani kami" },
      { label: "Penyaringan", value: "Kandidat disaring lebih dulu" },
    ],
    blocks: [
      {
        kind: "checks",
        title: "Yang kami sediakan",
        items: [
          "Tenaga kerja sesuai posisi dan kualifikasi yang Anda butuhkan.",
          "Penempatan di kantor Anda.",
          "Administrasi ketenagakerjaan dari kami.",
          "Penyaringan kandidat lebih dulu, sehingga yang Anda wawancarai sudah sesuai kebutuhan.",
        ],
      },
      {
        kind: "callout",
        title: "Posisi penagihan piutang",
        body:
          "Untuk penagihan piutang, lihat layanan Desk Collection. Di sana dijelaskan posisi Agent dan Senior, kualifikasi, serta cara kerja samanya.",
      },
    ],
  },

  "bpo": {
    slug: "bpo",
    cmsSlug: "enterprise-web-cloud",
    lead:
      "Serahkan proses bisnis rutin, fokus pada pertumbuhan. Kami mengelola sebagian proses bisnis perusahaan agar berjalan rapi dan efisien, sementara tim Anda mengerjakan hal yang paling penting.",
    glance: [
      { label: "Cakupan", value: "Proses bisnis rutin" },
      { label: "Contoh proses", value: "Layanan pelanggan dan administrasi" },
      { label: "Pelaporan", value: "Laporan yang jelas untuk Anda" },
    ],
    blocks: [
      {
        kind: "checks",
        title: "Proses yang bisa kami kelola",
        items: [
          "Layanan pelanggan.",
          "Administrasi.",
        ],
      },
      {
        kind: "callout",
        body:
          "Anda menerima laporan yang jelas, dan tim Anda bisa fokus pada hal yang paling penting.",
      },
    ],
  },

  "konsultasi-it": {
    slug: "konsultasi-it",
    cmsSlug: "cyber-security-auditing",
    lead:
      "Solusi teknologi yang pas untuk kebutuhan perusahaan Anda. Kami membantu perusahaan memilih dan menerapkan solusi teknologi yang sesuai dengan kebutuhan dan anggaran.",
    glance: [
      { label: "Mulai dari", value: "Menilai sistem yang ada" },
      { label: "Berikutnya", value: "Menyusun rencana" },
      { label: "Pendampingan", value: "Sampai penerapan" },
    ],
    blocks: [
      {
        kind: "steps",
        title: "Tahapan pendampingan",
        items: [
          "Menilai sistem yang ada.",
          "Menyusun rencana penerapan.",
          "Mendampingi penerapan.",
        ],
      },
      {
        kind: "callout",
        body:
          "Penjelasan kami jelas dan mudah dipahami, tanpa istilah teknis yang membingungkan.",
      },
    ],
  },

  "digital-business-transformation": {
    slug: "digital-business-transformation",
    cmsSlug: "digital-business-transformation",
    lead:
      "Digitalisasi proses bisnis dan sistem ERP terpadu. Kami memodernisasi operasional bisnis konvensional menjadi ekosistem digital otomatis yang hemat biaya dan efisien.",
    glance: [
      { label: "Fokus", value: "Operasional bisnis konvensional" },
      { label: "Arah", value: "Ekosistem digital otomatis" },
      { label: "Yang dikejar", value: "Biaya lebih hemat, proses efisien" },
    ],
    blocks: [],
  },
};

export function getLayananDetail(slug: string): LayananDetail | null {
  return layananDetail[slug] ?? null;
}

export function layananSlugs(): string[] {
  return Object.keys(layananDetail);
}

/** Cari produk CMS untuk satu halaman layanan: cocokkan slug CMS, lalu slug URL, lalu nama. */
export function matchProduct<T extends { slug?: string; name?: string }>(
  entry: LayananDetail,
  products: T[],
  fallbackName: string,
): T | null {
  return (
    products.find((p) => p.slug === entry.cmsSlug) ??
    products.find((p) => p.slug === entry.slug) ??
    products.find((p) => (p.name || "").toLowerCase() === fallbackName.toLowerCase()) ??
    null
  );
}
