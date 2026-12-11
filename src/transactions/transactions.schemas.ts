import { z } from 'zod';

const amountSchema = z
  .number()
  .finite()
  .positive()
  .max(9_000_000_000_000)
  .refine(
    (amount) => Math.abs(amount * 100 - Math.round(amount * 100)) < 0.000001,
    'amount must have at most 2 decimal places',
  );

const transactionTypeSchema = z.enum(['INCOME', 'EXPENSE']);
const dateSchema = z.iso.datetime({ offset: true });

export const createTransactionSchema = z.strictObject({
  type: transactionTypeSchema,
  amount: amountSchema,
  description: z.string().trim().min(1).max(500),
  category: z.string().trim().min(1).max(100).optional(),
  date: dateSchema.optional(),
});

export const updateTransactionSchema = z
  .strictObject({
    type: transactionTypeSchema.optional(),
    amount: amountSchema.optional(),
    description: z.string().trim().min(1).max(500).optional(),
    category: z.string().trim().min(1).max(100).nullable().optional(),
    date: dateSchema.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided',
  });

export const listTransactionsQuerySchema = z
  .strictObject({
    type: transactionTypeSchema.optional(),
    from: dateSchema.optional(),
    to: dateSchema.optional(),
  })
  .refine(
    ({ from, to }) =>
      from === undefined ||
      to === undefined ||
      Date.parse(from) <= Date.parse(to),
    {
      message: 'from must be earlier than or equal to to',
      path: ['from'],
    },
  );

export const summaryQuerySchema = z
  .strictObject({
    from: dateSchema.optional(),
    to: dateSchema.optional(),
  })
  .refine(
    ({ from, to }) =>
      from === undefined ||
      to === undefined ||
      Date.parse(from) <= Date.parse(to),
    {
      message: 'from must be earlier than or equal to to',
      path: ['from'],
    },
  );
export const transactionIdSchema = z.coerce.number().int().positive();

export type CreateTransactionDto = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionDto = z.infer<typeof updateTransactionSchema>;
export type ListTransactionsQuery = z.infer<typeof listTransactionsQuerySchema>;
export type SummaryQuery = z.infer<typeof summaryQuerySchema>;
