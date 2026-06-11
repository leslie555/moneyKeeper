import { z } from 'zod';

export const registerSchema = z.object({
  username: z.string().min(3, '用户名至少3个字符').max(30, '用户名最多30个字符'),
  password: z.string().min(6, '密码至少6位').max(100, '密码最多100位'),
});

export const loginSchema = z.object({
  username: z.string().min(1, '请输入用户名'),
  password: z.string().min(1, '请输入密码'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
