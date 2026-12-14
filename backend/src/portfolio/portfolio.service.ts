import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

const SERVICE_OPTIONS = [
  'Konsultasi IT',
  'Manpower Outsourcing',
  'BPO',
  'Produk Internal',
];

// Slug dipakai di URL halaman detail: /portofolio/<slug>.
function slugify(input: string): string {
  return (input || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

@Injectable()
export class PortfolioService {
  constructor(private prisma: PrismaService) {}

  private publicSelect = {
    id: true,
    title: true,
    slug: true,
    client: true,
    year: true,
    service: true,
    summary: true,
    body: true,
    coverUrl: true,
    galleryUrls: true,
    linkUrl: true,
    orderIndex: true,
    updatedAt: true,
  } as const;

  // Publik: hanya proyek yang ditampilkan.
  async findPublic() {
    return this.prisma.portfolioProject.findMany({
      where: { isVisible: true },
      orderBy: [{ orderIndex: 'asc' }, { createdAt: 'desc' }],
      select: this.publicSelect,
    });
  }

  async findPublicBySlug(slug: string) {
    const project = await this.prisma.portfolioProject.findFirst({
      where: { slug, isVisible: true },
      select: this.publicSelect,
    });
    if (!project) {
      throw new NotFoundException('Proyek portofolio tidak ditemukan');
    }
    return project;
  }

  // Admin: semua proyek, termasuk yang disembunyikan.
  async findAll() {
    return this.prisma.portfolioProject.findMany({
      orderBy: [{ orderIndex: 'asc' }, { createdAt: 'desc' }],
    });
  }

  private async uniqueSlug(title: string, ignoreId?: string): Promise<string> {
    const base = slugify(title) || 'proyek';
    let candidate = base;
    let counter = 2;
    // Cari slug yang belum dipakai proyek lain.
    while (true) {
      const existing = await this.prisma.portfolioProject.findUnique({
        where: { slug: candidate },
        select: { id: true },
      });
      if (!existing || existing.id === ignoreId) {
        return candidate;
      }
      candidate = `${base}-${counter}`;
      counter += 1;
    }
  }

  private normalizeService(value: any): string {
    const raw = typeof value === 'string' ? value.trim() : '';
    if (!raw) return SERVICE_OPTIONS[0];
    return raw.slice(0, 60);
  }

  private normalizeYear(value: any): number | null {
    if (value === null || value === undefined || value === '') return null;
    const year = Number(value);
    if (!Number.isFinite(year)) return null;
    const rounded = Math.trunc(year);
    if (rounded < 1900 || rounded > 2100) return null;
    return rounded;
  }

  private normalizeGallery(value: any): string[] {
    if (!Array.isArray(value)) return [];
    return value
      .filter((url) => typeof url === 'string' && url.trim().length > 0)
      .map((url) => url.trim())
      .slice(0, 12);
  }

  private normalizeLink(value: any): string | null {
    const raw = typeof value === 'string' ? value.trim() : '';
    if (!raw) return null;
    // Hanya izinkan tautan http(s) supaya tidak ada javascript: atau data: URL.
    if (!/^https?:\/\//i.test(raw)) return null;
    return raw.slice(0, 500);
  }

  async create(data: any) {
    const title = (data.title || '').trim();
    const client = (data.client || '').trim();
    const summary = (data.summary || '').trim();
    if (!title || !client || !summary) {
      throw new BadRequestException('Nama proyek, klien, dan deskripsi wajib diisi');
    }

    return this.prisma.portfolioProject.create({
      data: {
        title: title.slice(0, 200),
        slug: await this.uniqueSlug(title),
        client: client.slice(0, 200),
        year: this.normalizeYear(data.year),
        service: this.normalizeService(data.service),
        summary,
        body: typeof data.body === 'string' && data.body.trim() ? data.body : null,
        coverUrl: data.coverUrl || null,
        galleryUrls: this.normalizeGallery(data.galleryUrls),
        linkUrl: this.normalizeLink(data.linkUrl),
        isVisible: data.isVisible ?? true,
        orderIndex: Number.isFinite(Number(data.orderIndex))
          ? Math.trunc(Number(data.orderIndex))
          : 0,
      },
    });
  }

  async update(id: string, data: any) {
    const existing = await this.prisma.portfolioProject.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Proyek portofolio tidak ditemukan');
    }

    const nextTitle =
      typeof data.title === 'string' && data.title.trim()
        ? data.title.trim().slice(0, 200)
        : existing.title;

    return this.prisma.portfolioProject.update({
      where: { id },
      data: {
        title: nextTitle,
        slug:
          nextTitle !== existing.title
            ? await this.uniqueSlug(nextTitle, id)
            : existing.slug,
        client:
          typeof data.client === 'string' && data.client.trim()
            ? data.client.trim().slice(0, 200)
            : existing.client,
        year: data.year !== undefined ? this.normalizeYear(data.year) : existing.year,
        service:
          data.service !== undefined
            ? this.normalizeService(data.service)
            : existing.service,
        summary:
          typeof data.summary === 'string' && data.summary.trim()
            ? data.summary
            : existing.summary,
        body: data.body !== undefined ? (data.body || null) : existing.body,
        coverUrl: data.coverUrl !== undefined ? data.coverUrl || null : existing.coverUrl,
        galleryUrls:
          data.galleryUrls !== undefined
            ? this.normalizeGallery(data.galleryUrls)
            : existing.galleryUrls,
        linkUrl: data.linkUrl !== undefined ? this.normalizeLink(data.linkUrl) : existing.linkUrl,
        isVisible:
          data.isVisible !== undefined ? Boolean(data.isVisible) : existing.isVisible,
        orderIndex:
          data.orderIndex !== undefined && Number.isFinite(Number(data.orderIndex))
            ? Math.trunc(Number(data.orderIndex))
            : existing.orderIndex,
      },
    });
  }

  async setVisibility(id: string, isVisible: boolean) {
    const existing = await this.prisma.portfolioProject.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Proyek portofolio tidak ditemukan');
    }
    return this.prisma.portfolioProject.update({
      where: { id },
      data: { isVisible: Boolean(isVisible) },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.portfolioProject.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Proyek portofolio tidak ditemukan');
    }
    return this.prisma.portfolioProject.delete({ where: { id } });
  }
}
