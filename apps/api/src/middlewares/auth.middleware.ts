import type { NextFunction, Request, Response } from 'express';
import { type JwtPayload, verifyToken } from '../utils/jwt';
import { fail } from '../utils/response';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return fail(res, '未登录，请先登录', 401, 401);
  }

  const token = authHeader.split(' ')[1];
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    return fail(res, '无效或过期的 token', 401, 401);
  }
}
