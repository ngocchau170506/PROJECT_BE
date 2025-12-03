import { PrismaService } from '../database';

import { projects } from '@/models';
import { Prisma } from '@prisma/client';

export class ProjectsRepository {
	constructor(private readonly prismaService = new PrismaService()) {}

	async findProjects({ name, status, skip, take }: { name?: string; status?: string; skip: number; take: number; }): Promise<[projects[], number]> {
		const where: any = {};
		if (name) where.name = { contains: name, mode: 'insensitive' };
		if (status) where.status = status;

		return Promise.all([
			this.prismaService.projects.findMany({ where, skip, take }),
			this.prismaService.projects.count({ where }),
		]);
	}

	async findProjectById(id: string): Promise<projects | null> {
		return this.prismaService.projects.findUnique({ where: { id } });
	}

	async createProject(data: Prisma.projectsCreateInput): Promise<projects> {
		return this.prismaService.projects.create({ data });
	}

	async updateProject({ id, data }: { id: string; data: Prisma.projectsUpdateInput; }): Promise<projects> {
		return this.prismaService.projects.update({ where: { id }, data });
	}

	async deleteProject(id: string): Promise<projects> {
		return this.prismaService.projects.delete({ where: { id } });
	}
}

