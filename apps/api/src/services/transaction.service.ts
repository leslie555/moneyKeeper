import { Prisma } from '@prisma/client';
import { transactionRepository } from '../repositories/transaction.repository';
import type {
  CreateTransactionInput,
  TransactionQuery,
  UpdateTransactionInput,
} from '../validators/transaction.validator';
import { ServiceError } from './auth.service';

export const transactionService = {
  async create(input: CreateTransactionInput, userId: number) {
    return transactionRepository.create({
      type: input.type,
      amount: new Prisma.Decimal(input.amount),
      category: input.category,
      date: new Date(input.date),
      note: input.note || '',
      userId,
    });
  },

  async findByUser(userId: number, query: TransactionQuery) {
    const [list, total] = await transactionRepository.findByUser(userId, {
      type: query.type,
      page: query.page || 1,
      pageSize: query.pageSize || 20,
    });
    return {
      list: list.map(t => ({
        ...t,
        amount: Number(t.amount),
      })),
      total,
      page: query.page || 1,
      pageSize: query.pageSize || 20,
    };
  },

  async update(id: number, input: UpdateTransactionInput, userId: number) {
    const tx = await transactionRepository.findById(id);
    if (!tx) throw new ServiceError('记录不存在', 404);
    if (tx.userId !== userId) throw new ServiceError('无权修改此记录', 403);

    const data: Record<string, unknown> = {};
    if (input.type !== undefined) data.type = input.type;
    if (input.amount !== undefined) data.amount = new Prisma.Decimal(input.amount);
    if (input.category !== undefined) data.category = input.category;
    if (input.date !== undefined) data.date = new Date(input.date);
    if (input.note !== undefined) data.note = input.note;

    const updated = await transactionRepository.update(id, data);
    return { ...updated, amount: Number(updated.amount) };
  },

  async delete(id: number, userId: number) {
    const tx = await transactionRepository.findById(id);
    if (!tx) throw new ServiceError('记录不存在', 404);
    if (tx.userId !== userId) throw new ServiceError('无权删除此记录', 403);
    await transactionRepository.delete(id);
  },
};
