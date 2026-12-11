var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { createTransactionSchema, listTransactionsQuerySchema, summaryQuerySchema, transactionIdSchema, updateTransactionSchema, } from './transactions.schemas.js';
let TransactionsController = class TransactionsController {
    transactions;
    constructor(transactions) {
        this.transactions = transactions;
    }
    summary(query) {
        return this.transactions.summary(query);
    }
    create(body) {
        return this.transactions.create(body);
    }
    findAll(query) {
        return this.transactions.findAll(query);
    }
    findOne(id) {
        return this.transactions.findOne(id);
    }
    update(id, body) {
        return this.transactions.update(id, body);
    }
    remove(id) {
        return this.transactions.remove(id);
    }
};
__decorate([
    Get('summary'),
    __param(0, Query({ schema: summaryQuerySchema })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "summary", null);
__decorate([
    Post(),
    __param(0, Body({ schema: createTransactionSchema })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query({ schema: listTransactionsQuerySchema })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', { schema: transactionIdSchema })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', { schema: transactionIdSchema })),
    __param(1, Body({ schema: updateTransactionSchema })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    __param(0, Param('id', { schema: transactionIdSchema })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "remove", null);
TransactionsController = __decorate([
    Controller('transactions'),
    __metadata("design:paramtypes", [TransactionsService])
], TransactionsController);
export { TransactionsController };
//# sourceMappingURL=transactions.controller.js.map