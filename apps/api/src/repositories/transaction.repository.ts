import type { Prisma } from '@prisma/client';
import { prisma } from '../utils/prisma';

export const transactionRepository = {
  create(data: {
    type: string;
    amount: Prisma.Decimal;
    category: string;
    date: string;
    note: string;
    userId: number;
  }) {
    return prisma.transaction.create({ data });
  },

  findById(id: number) {
    return prisma.transaction.findUnique({ where: { id } });
  },

  findByUser(userId: number, options: { type?: string; page: number; pageSize: number }) {
    const where: Prisma.TransactionWhereInput = { userId };
    if (options.type) where.type = options.type;

    return prisma.$transaction([
      prisma.transaction.findMany({
        where,
        orderBy: { date: 'desc' },
        skip: (options.page - 1) * options.pageSize,
        take: options.pageSize,
      }),
      prisma.transaction.count({ where }),
    ]);
  },

  update(
    id: number,
    data: {
      type?: string;
      amount?: Prisma.Decimal;
      category?: string;
      date?: string;
      note?: string;
    },
  ) {
    return prisma.transaction.update({ where: { id }, data });
  },

  delete(id: number) {
    return prisma.transaction.delete({ where: { id } });
  },
};
