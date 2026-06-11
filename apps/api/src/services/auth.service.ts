import bcrypt from 'bcryptjs';
import { userRepository } from '../repositories/user.repository';
import { signToken } from '../utils/jwt';
import type { LoginInput, RegisterInput } from '../validators/auth.validator';

export const authService = {
  async register(input: RegisterInput) {
    const existing = await userRepository.findByUsername(input.username);
    if (existing) {
      throw new ServiceError('用户名已存在', 409);
    }
    const hashedPassword = await bcrypt.hash(input.password, 10);
    const user = await userRepository.create(input.username, hashedPassword);
    const token = signToken({ userId: user.id, username: user.username });
    return { user, token };
  },

  async login(input: LoginInput) {
    const user = await userRepository.findByUsername(input.username);
    if (!user) {
      throw new ServiceError('用户名或密码错误', 401);
    }
    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) {
      throw new ServiceError('用户名或密码错误', 401);
    }
    const token = signToken({ userId: user.id, username: user.username });
    return {
      user: { id: user.id, username: user.username, createdAt: user.createdAt },
      token,
    };
  },
};

export class ServiceError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}
