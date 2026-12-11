import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { TransactionsService } from '../src/transactions/transactions.service.js';

describe('Expense Tracker API (e2e)', () => {
  let app: INestApplication<App>;
  const transactions = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
    summary: vi.fn(),
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue({})
      .overrideProvider(TransactionsService)
      .useValue(transactions)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a transaction', async () => {
    transactions.create.mockResolvedValue({
      id: 1,
      type: 'EXPENSE',
      amount: 25.5,
      description: 'Lunch',
      category: 'Food',
      date: '2026-12-11T00:00:00.000Z',
    });

    await request(app.getHttpServer())
      .post('/transactions')
      .send({
        type: 'EXPENSE',
        amount: 25.5,
        description: 'Lunch',
        category: 'Food',
      })
      .expect(201)
      .expect(({ body }) => {
        expect(body).toMatchObject({ id: 1, type: 'EXPENSE', amount: 25.5 });
      });
  });

  it('rejects invalid amounts', async () => {
    await request(app.getHttpServer())
      .post('/transactions')
      .send({ type: 'EXPENSE', amount: -1, description: 'Invalid' })
      .expect(400);

    expect(transactions.create).not.toHaveBeenCalled();
  });

  it('lists transactions with filters', async () => {
    transactions.findAll.mockResolvedValue([]);

    await request(app.getHttpServer())
      .get('/transactions?type=INCOME')
      .expect(200)
      .expect([]);

    expect(transactions.findAll).toHaveBeenCalledWith({ type: 'INCOME' });
  });

  it('returns the summary', async () => {
    transactions.summary.mockResolvedValue({
      income: 100,
      expense: 40,
      balance: 60,
      transactionCount: 2,
    });

    await request(app.getHttpServer())
      .get('/transactions/summary')
      .expect(200)
      .expect({
        income: 100,
        expense: 40,
        balance: 60,
        transactionCount: 2,
      });
  });

  it('returns 400 for an invalid id and 404 for a missing transaction', async () => {
    await request(app.getHttpServer())
      .get('/transactions/not-an-id')
      .expect(400);

    transactions.findOne.mockRejectedValue(
      new NotFoundException('Transaction 404 was not found'),
    );
    await request(app.getHttpServer()).get('/transactions/404').expect(404);
  });

  it('updates and deletes transactions', async () => {
    transactions.update.mockResolvedValue({ id: 1, amount: 30 });
    transactions.remove.mockResolvedValue(undefined);

    await request(app.getHttpServer())
      .patch('/transactions/1')
      .send({ amount: 30 })
      .expect(200)
      .expect({ id: 1, amount: 30 });

    await request(app.getHttpServer()).delete('/transactions/1').expect(204);
  });

  afterAll(async () => {
    await app.close();
  });
});
