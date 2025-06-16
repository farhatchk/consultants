import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMonthlyDeclarationInput } from './dto/create-monthly-declaration.input';
import { UpdateMonthlyDeclarationInput } from './dto/update-monthly-declaration.input';

@Injectable()
export class MonthlyDeclarationService {
  constructor(private prisma: PrismaService) {}

  // Get all monthly declarations
  async getMonthlyDeclarations() {
    return this.prisma.monthlyDeclaration.findMany({
      include: { invoiceRows: true, user: true },
    });
  }

  // Get a single monthly declaration by ID
  async getMonthlyDeclaration(id: string) {
    return this.prisma.monthlyDeclaration.findUnique({
      where: { id },
      include: { invoiceRows: true, user: true },
    });
  }

  // Get monthly declarations by user ID
  async getUserMonthlyDeclarations(userId: string) {
    return this.prisma.monthlyDeclaration.findMany({
      where: { userId },
      include: { invoiceRows: true },
    });
  }

  // Get monthly declarations by status
  async getDeclarationsByStatus(status: string) {
    return this.prisma.monthlyDeclaration.findMany({
      where: { status },
      include: { invoiceRows: true },
    });
  }

  // Create a new monthly declaration
  async createMonthlyDeclaration(
    userId: string,
    data: CreateMonthlyDeclarationInput,
  ) {
    return this.prisma.monthlyDeclaration.create({
      data: {
        status: data.status,
        userId, // Passed separately
        invoiceRows: {
          create: data.invoiceRows,
        },
      },
      include: { invoiceRows: true },
    });
  }

  // Update an existing monthly declaration
  async updateMonthlyDeclaration(data: UpdateMonthlyDeclarationInput) {
    const { id, ...updateData } = data;
    return this.prisma.monthlyDeclaration.update({
      where: { id },
      data: {
        ...updateData,
        invoiceRows: updateData.invoiceRows
          ? {
              deleteMany: {}, // Clear existing rows
              create: updateData.invoiceRows, // Add new rows
            }
          : undefined,
      },
      include: { invoiceRows: true },
    });
  }
}
