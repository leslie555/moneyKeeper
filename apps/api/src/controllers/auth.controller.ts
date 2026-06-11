import type { NextFunction, Request, Response } from 'express';
import { authService, ServiceError } from '../services/auth.service';
import { fail, success } from '../utils/response';

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.register(req.body);
      return success(res, result, '注册成功', 201);
    } catch (err) {
      if (err instanceof ServiceError) {
        return fail(res, err.message, err.statusCode, err.statusCode);
      }
      next(err);
    }
  },

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.login(req.body);
      return success(res, result, '登录成功');
    } catch (err) {
      if (err instanceof ServiceError) {
        return fail(res, err.message, err.statusCode, err.statusCode);
      }
      next(err);
    }
  },

  async me(req: Request, res: Response) {
    return success(res, req.user, 'ok');
  },
};
