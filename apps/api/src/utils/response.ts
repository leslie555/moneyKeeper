import type { Response } from 'express';

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T | null;
}

export function success<T>(res: Response, data: T, message = 'ok', code = 200) {
  const body: ApiResponse<T> = { code, message, data };
  return res.status(code).json(body);
}

export function fail(res: Response, message: string, code = 400, statusCode?: number) {
  const body: ApiResponse<null> = { code, message, data: null };
  return res.status(statusCode || code).json(body);
}
