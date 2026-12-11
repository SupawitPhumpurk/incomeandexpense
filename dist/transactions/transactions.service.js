var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
let TransactionsService = class TransactionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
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
    async findAll(query) {
        const transactions = await this.prisma.transaction.findMany({
            where: this.buildWhere(query),
            orderBy: [{ date: 'desc' }, { id: 'desc' }],
        });
        return transactions.map((transaction) => this.toResponse(transaction));
    }
    async findOne(id) {
        const transaction = await this.prisma.transaction.findUnique({
            where: { id },
        });
        if (!transaction) {
            throw new NotFoundException(`Transaction ${id} was not found`);
        }
        return this.toResponse(transaction);
    }
    async update(id, dto) {
        try {
            const transaction = await this.prisma.transaction.update({
                where: { id },
                data: {
                    type: dto.type,
                    amountSatang: dto.amount === undefined
                        ? undefined
                        : BigInt(Math.round(dto.amount * 100)),
                    description: dto.description,
                    category: dto.category,
                    date: dto.date === undefined ? undefined : new Date(dto.date),
                },
            });
            return this.toResponse(transaction);
        }
        catch (error) {
            if (isRecordNotFound(error)) {
                throw new NotFoundException(`Transaction ${id} was not found`);
            }
            throw error;
        }
    }
    async remove(id) {
        try {
            await this.prisma.transaction.delete({ where: { id } });
        }
        catch (error) {
            if (isRecordNotFound(error)) {
                throw new NotFoundException(`Transaction ${id} was not found`);
            }
            throw error;
        }
    }
    async summary(query) {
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
    buildWhere(query) {
        const where = {};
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
    toResponse(transaction) {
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
    toBaht(amountSatang) {
        return Number(amountSatang) / 100;
    }
};
TransactionsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], TransactionsService);
export { TransactionsService };
function isRecordNotFound(error) {
    return (typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2025');
}
//# sourceMappingURL=transactions.service.js.map