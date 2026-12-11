import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import {
  createTransactionSchema,
  listTransactionsQuerySchema,
  summaryQuerySchema,
  transactionIdSchema,
  updateTransactionSchema,
  type CreateTransactionDto,
  type ListTransactionsQuery,
  type SummaryQuery,
  type UpdateTransactionDto,
} from './transactions.schemas.js';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactions: TransactionsService) {}

  @Get('summary')
  summary(@Query({ schema: summaryQuerySchema }) query: SummaryQuery) {
    return this.transactions.summary(query);
  }

  @Post()
  create(
    @Body({ schema: createTransactionSchema }) body: CreateTransactionDto,
  ) {
    return this.transactions.create(body);
  }

  @Get()
  findAll(
    @Query({ schema: listTransactionsQuerySchema })
    query: ListTransactionsQuery,
  ) {
    return this.transactions.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', { schema: transactionIdSchema }) id: number) {
    return this.transactions.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', { schema: transactionIdSchema }) id: number,
    @Body({ schema: updateTransactionSchema }) body: UpdateTransactionDto,
  ) {
    return this.transactions.update(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', { schema: transactionIdSchema }) id: number) {
    return this.transactions.remove(id);
  }
}
