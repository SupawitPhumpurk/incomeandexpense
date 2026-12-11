import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateTransactionDto, ListTransactionsQuery, SummaryQuery, UpdateTransactionDto } from './transactions.schemas.js';
export declare class TransactionsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateTransactionDto): Promise<{
        id: number;
        type: string;
        amount: number;
        description: string;
        category: string | null;
        date: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(query: ListTransactionsQuery): Promise<{
        id: number;
        type: string;
        amount: number;
        description: string;
        category: string | null;
        date: Date;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        type: string;
        amount: number;
        description: string;
        category: string | null;
        date: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, dto: UpdateTransactionDto): Promise<{
        id: number;
        type: string;
        amount: number;
        description: string;
        category: string | null;
        date: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number): Promise<void>;
    summary(query: SummaryQuery): Promise<{
        income: number;
        expense: number;
        balance: number;
        transactionCount: number;
    }>;
    private buildWhere;
    private toResponse;
    private toBaht;
}
