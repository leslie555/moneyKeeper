import { prisma } from '../utils/prisma';

export const userRepository = {
  findByUsername(username: string) {
    return prisma.user.findUnique({ where: { username } });
  },

  findById(id: number) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, username: true, createdAt: true },
    });
  },

  create(username: string, password: string) {
    return prisma.user.create({
      data: { username, password },
      select: { id: true, username: true, createdAt: true },
    });
  },
};
