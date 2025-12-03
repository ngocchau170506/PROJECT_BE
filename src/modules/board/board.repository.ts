import { PrismaService } from '../database';

import { boards } from '@/models';
import { Prisma } from '@prisma/client';

export class BoardRepository {
  constructor(private readonly prismaService = new PrismaService()) {}

  async findBoards({ projectId, skip, take }: { projectId?: string; skip: number; take: number; }): Promise<[boards[], number]> {
    const where: any = {};
    if (projectId) where.projectId = projectId;

    return Promise.all([
      this.prismaService.boards.findMany({ where, skip, take }),
      this.prismaService.boards.count({ where }),
    ]);
  }

  async findBoardById(id: string): Promise<boards | null> {
    return this.prismaService.boards.findUnique({ where: { id } });
  }

  async createBoard(data: Prisma.boardsCreateInput): Promise<boards> {
    return this.prismaService.boards.create({ data });
  }

  async updateBoard({ id, data }: { id: string; data: Prisma.boardsUpdateInput }): Promise<boards> {
    return this.prismaService.boards.update({ where: { id }, data });
  }

  async deleteBoard(id: string): Promise<boards> {
    return this.prismaService.boards.delete({ where: { id } });
  }
}
