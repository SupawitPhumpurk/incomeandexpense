import { TransactionsService } from './transactions.service.js';
import { type CreateTransactionDto, type ListTransactionsQuery, type SummaryQuery, type UpdateTransactionDto } from './transactions.schemas.js';
export declare class TransactionsController {
    private readonly transactions;
    constructor(transactions: TransactionsService);
    summary(query: SummaryQuery): Promise<{
        income: number;
        expense: number;
        balance: number;
        transactionCount: number;
    }>;
    create(body: CreateTransactionDto): Promise<{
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
    update(id: number, body: UpdateTransactionDto): Promise<{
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
}
