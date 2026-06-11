import type { NextFunction, Request, Response } from 'express';
import { ServiceError } from '../services/auth.service';
import { transactionService } from '../services/transaction.service';
import { fail, success } from '../utils/response';
import type { TransactionQuery } from '../validators/transaction.validator';

export const transactionController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const tx = await transactionService.create(req.body, req.user!.userId);
      return success(res, { ...tx, amount: Number(tx.amount) }, '添加成功', 201);
    } catch (err) {
      if (err instanceof ServiceError)
        return fail(res, err.message, err.statusCode, err.statusCode);
      next(err);
    }
  },

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await transactionService.findByUser(
        req.user!.userId,
        req.query as unknown as TransactionQuery,
      );
      return success(res, result, 'ok');
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(String(req.params.id), 10);
      const tx = await transactionService.update(id, req.body, req.user!.userId);
      return success(res, tx, '修改成功');
    } catch (err) {
      if (err instanceof ServiceError)
        return fail(res, err.message, err.statusCode, err.statusCode);
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(String(req.params.id), 10);
      await transactionService.delete(id, req.user!.userId);
      return success(res, null, '删除成功');
    } catch (err) {
      if (err instanceof ServiceError)
        return fail(res, err.message, err.statusCode, err.statusCode);
      next(err);
    }
  },
};
