import type { NextFunction, Request, Response } from 'express';
import type { ApiResponse } from '../utils/response';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('[Error]', err.message, err.stack);

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    const body: ApiResponse = { code: 401, message: '无效或过期的 token', data: null };
    return res.status(401).json(body);
  }

  if (err.name === 'ZodError') {
    const body: ApiResponse = { code: 400, message: '请求参数验证失败', data: null };
    return res.status(400).json(body);
  }

  const body: ApiResponse = { code: 500, message: '服务器内部错误', data: null };
  return res.status(500).json(body);
}
