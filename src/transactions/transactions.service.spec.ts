import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { TransactionsService } from './transactions.service.js';

const now = new Date('2026-12-11T00:00:00.000Z');

function makeTransaction(overrides: Record<string, unknown> = {}) {
  return {
    id: 1,
    type: 'INCOME',
    amountSatang: 12345n,
    description: 'Salary',
    category: 'Work',
    date: now,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

describe('TransactionsService', () => {
  let service: TransactionsService;
  let prisma: {
    transaction: {
      create: ReturnType<typeof vi.fn>;
      findMany: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
      delete: ReturnType<typeof vi.fn>;
      aggregate: ReturnType<typeof vi.fn>;
      count: ReturnType<typeof vi.fn>;
    };
    $transaction: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    prisma = {
      transaction: {
        create: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
        aggregate: vi.fn(),
        count: vi.fn(),
      },
      $transaction: vi.fn(),
    };
    service = new TransactionsService(prisma as unknown as PrismaService);
  });

  it('stores amounts as integer satang and returns baht', async () => {
    prisma.transaction.create.mockResolvedValue(makeTransaction());

    const result = await service.create({
      type: 'INCOME',
      amount: 123.45,
      description: 'Salary',
      category: 'Work',
    });

    expect(prisma.transaction.create).toHaveBeenCalledWith({
      data: {
        type: 'INCOME',
        amountSatang: 12345n,
        description: 'Salary',
        category: 'Work',
        date: undefined,
      },
    });
    expect(result.amount).toBe(123.45);
  });

  it('throws NotFoundException when an item does not exist', async () => {
    prisma.transaction.findUnique.mockResolvedValue(null);

    await expect(service.findOne(404)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('updates only supplied fields and allows clearing the category', async () => {
    prisma.transaction.update.mockResolvedValue(
      makeTransaction({ category: null, amountSatang: 2500n }),
    );

    const result = await service.update(1, {
      amount: 25,
      category: null,
    });

    expect(prisma.transaction.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: {
        type: undefined,
        amountSatang: 2500n,
        description: undefined,
        category: null,
        date: undefined,
      },
    });
    expect(result).toMatchObject({ amount: 25, category: null });
  });

  it('calculates income, expense, balance, and count', async () => {
    prisma.$transaction.mockResolvedValue([
      { _sum: { amountSatang: 10000n } },
      { _sum: { amountSatang: 3500n } },
      3,
    ]);

    await expect(service.summary({})).resolves.toEqual({
      income: 100,
      expense: 35,
      balance: 65,
      transactionCount: 3,
    });
  });
});
