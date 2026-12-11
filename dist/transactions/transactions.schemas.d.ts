import { z } from 'zod';
export declare const createTransactionSchema: z.ZodObject<{
    type: z.ZodEnum<{
        INCOME: "INCOME";
        EXPENSE: "EXPENSE";
    }>;
    amount: z.ZodNumber;
    description: z.ZodString;
    category: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strict>;
export declare const updateTransactionSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodEnum<{
        INCOME: "INCOME";
        EXPENSE: "EXPENSE";
    }>>;
    amount: z.ZodOptional<z.ZodNumber>;
    description: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    date: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strict>;
export declare const listTransactionsQuerySchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodEnum<{
        INCOME: "INCOME";
        EXPENSE: "EXPENSE";
    }>>;
    from: z.ZodOptional<z.ZodISODateTime>;
    to: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strict>;
export declare const summaryQuerySchema: z.ZodObject<{
    from: z.ZodOptional<z.ZodISODateTime>;
    to: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strict>;
export declare const transactionIdSchema: z.ZodCoercedNumber<unknown>;
export type CreateTransactionDto = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionDto = z.infer<typeof updateTransactionSchema>;
export type ListTransactionsQuery = z.infer<typeof listTransactionsQuerySchema>;
export type SummaryQuery = z.infer<typeof summaryQuerySchema>;
