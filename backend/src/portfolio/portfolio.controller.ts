import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Body,
  Header,
  UseGuards,
} from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard.js';
import { PortfolioService } from './portfolio.service.js';

@Controller('api/portfolio')
export class PortfolioController {
  constructor(private readonly service: PortfolioService) {}

  // Publik: hanya proyek yang ditampilkan. Di-cache di CDN seperti endpoint
  // publik lain supaya tidak memakan kuota Vercel.
  @Get()
  @Header('Cache-Control', 'public, max-age=60, s-maxage=60, stale-while-revalidate=300')
  async findPublic() {
    return this.service.findPublic();
  }

  // Admin: daftar lengkap termasuk yang disembunyikan. Harus dideklarasikan
  // sebelum route :slug supaya "admin" tidak dianggap slug.
  @UseGuards(AdminGuard)
  @Get('admin/all')
  @Header('Cache-Control', 'no-store')
  async findAll() {
    return this.service.findAll();
  }

  @Get(':slug')
  @Header('Cache-Control', 'public, max-age=60, s-maxage=60, stale-while-revalidate=300')
  async findOne(@Param('slug') slug: string) {
    return this.service.findPublicBySlug(slug);
  }

  @UseGuards(AdminGuard)
  @Post()
  async create(@Body() body: any) {
    return this.service.create(body);
  }

  @UseGuards(AdminGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(id, body);
  }

  @UseGuards(AdminGuard)
  @Patch(':id/visibility')
  async setVisibility(@Param('id') id: string, @Body() body: any) {
    return this.service.setVisibility(id, body?.isVisible);
  }

  @UseGuards(AdminGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
