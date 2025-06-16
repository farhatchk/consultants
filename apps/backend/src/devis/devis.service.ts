'use client';

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDevisInput } from './dto/create-devis.input';
import { UpdateDevisInput } from './dto/update-devis.input';
import { PdfService } from 'src/pdf/pdf.service';

@Injectable()
export class DevisService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pdfService: PdfService,
  ) {}

  async getAllDevis() {
    return await this.prisma.devis.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        client: {
          include: {
            user: true,
          },
        },
        devisExtra: true,
        creator: true,
        devisBC: {
          include: {
            devisBC: true,
          },
        },
      },
    });
  }

  async generateDevisPdf(id: string) {
    const devis = await this.prisma.devis.findUnique({
      where: { id },
      include: {
        client: {
          include: {
            user: true,
          },
        },
        devisExtra: true,
      },
    });

    if (!devis) throw new NotFoundException();

    const pdfBuffer = await this.pdfService.generatePdf(
      'createDevisPdf',
      devis,
    );
    return pdfBuffer.toString('base64');
  }

  async getDevisById(id: string) {
    return await this.prisma.devis.findUnique({
      where: { id },
      include: {
        client: {
          include: {
            user: true,
          },
        },
        devisExtra: true,
        creator: true,
      },
    });
  }

  async getDevisByCreatorId(userId: string, type: string) {
    return await this.prisma.devis.findMany({
      where: { creatorId: userId, type },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        client: {
          include: {
            user: true,
          },
        },
        devisExtra: true,
        creator: true,
        devisBC: {
          include: {
            devisBC: true,
          },
        },
      },
    });
  }

  async createDevis(userId: string, data: CreateDevisInput) {
    const { clientId, devisExtra, type, devisId, ...devisData } = data;
    const year = new Date().getFullYear();

    const result = await this.prisma.$transaction(async (tx) => {
      let sequence = await tx.sequence.findFirst({
        where: {
          type: type ?? 'devis',
          year,
          creatorId: userId,
        },
      });

      if (!sequence) {
        sequence = await tx.sequence.create({
          data: {
            year,
            creatorId: userId,
            currentSeq: 1,
            type: type ?? 'devis',
          },
        });
      } else {
        sequence = await tx.sequence.update({
          where: {
            id: sequence.id,
            year: year,
            creatorId: userId,
            type: type ?? 'devis',
          },
          data: {
            currentSeq: { increment: 1 },
          },
        });
      }

      const nextSeq = sequence.currentSeq;
      const ref = `${nextSeq}/${year}`;

      const client = await tx.client.findUnique({
        where: { userId: clientId },
      });

      const devis = await tx.devis.create({
        data: {
          ...devisData,
          type,
          ref,
          creator: { connect: { id: userId } },
          client: client ? { connect: { id: client.id } } : undefined,
          devisBC: devisId ? { connect: { id: devisId } } : undefined,
          devisExtra: devisExtra
            ? {
                create: devisExtra.map((extra) => ({ ...extra })),
              }
            : undefined,
        },
        include: {
          client: { include: { user: true } },
          devisExtra: true,
          creator: true,
        },
      });

      return devis;
    });

    return result;
  }

  async updateDevis(id: string, data: UpdateDevisInput) {
    const { clientId, devisExtra = [], devisId, ...devisData } = data;

    const extrasToUpdate = devisExtra.filter((e) => !!e.id);
    const extrasToCreate = devisExtra
      .filter((e) => !e.id)
      .map(({ id, ...rest }) => rest);

    const client = clientId
      ? await this.prisma.client.findUnique({ where: { userId: clientId } })
      : undefined;

    return this.prisma.$transaction(async (prisma) => {
      await prisma.devis.update({
        where: { id },
        data: {
          ...devisData,
          ...(client && { client: { connect: { id: client.id } } }),
          ...(devisId && { devisBC: { connect: { id: devisId } } }),
        },
      });

      await prisma.devisExtra.deleteMany({
        where: {
          devisId: id,
          id: {
            notIn: extrasToUpdate.map((e) => e.id!),
          },
        },
      });

      await Promise.all(
        extrasToUpdate.map((extra) =>
          prisma.devisExtra.update({
            where: { id: extra.id },
            data: {
              designation: extra.designation,
              qte: extra.qte,
              price: extra.price,
              tva: extra.tva,
            },
          }),
        ),
      );

      await prisma.devisExtra.createMany({
        data: extrasToCreate.map((extra) => ({
          ...extra,
          devisId: id,
        })),
      });

      return prisma.devis.findUnique({
        where: { id },
        include: {
          client: { include: { user: true } },
          devisExtra: true,
          creator: true,
        },
      });
    });
  }

  async removeDevis(id: string) {
    return await this.prisma.devis.delete({
      where: { id },
      include: {
        client: {
          include: {
            user: true,
          },
        },
        devisExtra: true,
        creator: true,
      },
    });
  }
}
