import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    const settings = await this.prisma.setting.findMany();

    return Object.fromEntries(
      settings.map((s: any) => [s.key, s.value])
    );
  }

  async upsert(key: string, value: string) {
    return this.prisma.setting.upsert({
      where: { key },
      create: { key, value },
      update: { value },
    });
  }

  async upsertMany(data: Record<string, string | undefined>) {
    const entries = Object.entries(data).filter(
      ([, value]) => value !== undefined,
    ) as [string, string][];

    if (entries.length === 0) {
      return this.getAll();
    }

    await this.prisma.$transaction(
      entries.map(([key, value]) =>
        this.prisma.setting.upsert({
          where: { key },
          create: { key, value: String(value) },
          update: { value: String(value) },
        }),
      ),
    );

    return this.getAll();
  }
}