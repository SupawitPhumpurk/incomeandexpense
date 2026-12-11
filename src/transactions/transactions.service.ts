import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  CreateTransactionDto,
  ListTransactionsQuery,
  SummaryQuery,
  UpdateTransactionDto,
} from './transactions.schemas.js';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTransactionDto) {
    const transaction = await this.prisma.transaction.create({
      data: {
        type: dto.type,
        amountSatang: BigInt(Math.round(dto.amount * 100)),
        description: dto.description,
        category: dto.category,
        date: dto.date ? new Date(dto.date) : undefined,
      },
    });

    return this.toResponse(transaction);
  }

  async findAll(query: ListTransactionsQuery) {
    const transactions = await this.prisma.transaction.findMany({
      where: this.buildWhere(query),
      orderBy: [{ date: 'desc' }, { id: 'desc' }],
    });

    return transactions.map((transaction) => this.toResponse(transaction));
  }

  async findOne(id: number) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      throw new NotFoundException(`Transaction ${id} was not found`);
    }

    return this.toResponse(transaction);
  }

  async update(id: number, dto: UpdateTransactionDto) {
    try {
      const transaction = await this.prisma.transaction.update({
        where: { id },
        data: {
          type: dto.type,
          amountSatang:
            dto.amount === undefined
              ? undefined
              : BigInt(Math.round(dto.amount * 100)),
          description: dto.description,
          category: dto.category,
          date: dto.date === undefined ? undefined : new Date(dto.date),
        },
      });

      return this.toResponse(transaction);
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException(`Transaction ${id} was not found`);
      }
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.transaction.delete({ where: { id } });
    } catch (error) {
      if (isRecordNotFound(error)) {
        throw new NotFoundException(`Transaction ${id} was not found`);
      }
      throw error;
    }
  }

  async summary(query: SummaryQuery) {
    const where = this.buildWhere(query);
    const [income, expense, transactionCount] = await this.prisma.$transaction([
      this.prisma.transaction.aggregate({
        where: { ...where, type: 'INCOME' },
        _sum: { amountSatang: true },
      }),
      this.prisma.transaction.aggregate({
        where: { ...where, type: 'EXPENSE' },
        _sum: { amountSatang: true },
      }),
      this.prisma.transaction.count({ where }),
    ]);

    const incomeSatang = income._sum.amountSatang ?? 0n;
    const expenseSatang = expense._sum.amountSatang ?? 0n;

    return {
      income: this.toBaht(incomeSatang),
      expense: this.toBaht(expenseSatang),
      balance: this.toBaht(incomeSatang - expenseSatang),
      transactionCount,
    };
  }

  private buildWhere(
    query: ListTransactionsQuery | SummaryQuery,
  ): Prisma.TransactionWhereInput {
    const where: Prisma.TransactionWhereInput = {};
    if ('type' in query && query.type) {
      where.type = query.type;
    }

    if (query.from || query.to) {
      where.date = {
        ...(query.from ? { gte: new Date(query.from) } : {}),
        ...(query.to ? { lte: new Date(query.to) } : {}),
      };
    }

    return where;
  }

  private toResponse(transaction: {
    id: number;
    type: string;
    amountSatang: bigint;
    description: string;
    category: string | null;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: transaction.id,
      type: transaction.type,
      amount: this.toBaht(transaction.amountSatang),
      description: transaction.description,
      category: transaction.category,
      date: transaction.date,
      createdAt: transaction.createdAt,
      updatedAt: transaction.updatedAt,
    };
  }

  private toBaht(amountSatang: bigint): number {
    return Number(amountSatang) / 100;
  }
}

function isRecordNotFound(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'P2025'
  );
}
