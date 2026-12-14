import {
  Controller,
  Get,
  Put,
  Body,
  Header,
  Req,
  Res,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard.js';
import { CompanyProfileService } from './company-profile.service.js';

@Controller('api/company-profile')
export class CompanyProfileController {
  constructor(private readonly service: CompanyProfileService) {}

  @Get()
  // Cache singkat di CDN: profil jarang berubah, perubahan dari admin tampil
  // publik maksimal 1 menit.
  @Header('Cache-Control', 'public, max-age=60, s-maxage=60, stale-while-revalidate=300')
  async getProfile(@Req() req: any) {
    const profile = await this.service.getProfile();
    return this.service.toPublicProfile(profile, this.origin(req));
  }

  @Get('logo')
  @Header('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
  async logo(@Res() res: any) {
    return this.sendAsset(res, 'logo', 'Logo belum diatur di CMS.');
  }

  @Get('hero-bg')
  @Header('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
  async heroBg(@Res() res: any) {
    return this.sendAsset(res, 'heroBg', 'Background hero belum diatur di CMS.');
  }

  private async sendAsset(res: any, kind: 'logo' | 'heroBg', notFoundMessage: string) {
    const asset: any = await this.service.readAsset(kind);
    if (!asset) throw new NotFoundException(notFoundMessage);
    if (asset.redirect) return res.redirect(302, asset.redirect);
    res.setHeader('Content-Type', asset.contentType);
    res.setHeader(
      'Cache-Control',
      'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    );
    return res.send(asset.buffer);
  }

  private origin(req: any) {
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const proto = req.headers['x-forwarded-proto'] || 'https';
    return `${proto}://${host}`;
  }

  @UseGuards(AdminGuard)
  @Put()
  async updateProfile(@Body() body: any) {
    return this.service.updateProfile(body);
  }
}
