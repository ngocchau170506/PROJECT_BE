import { Exception } from '@tsed/exceptions';
import { Request, Response } from 'express';

import { CreateProjectRequestDto } from './dtos/requests/createProject.request';
import { UpdateProjectRequestDto } from './dtos/requests/updateProject.request';
import { ProjectsService } from './project.service';

import { HttpResponseDto, PaginationDto } from '@/common';

export class ProjectsController {
	constructor(private readonly projectsService: ProjectsService = new ProjectsService()) {}

	async getProjects(req: Request): Promise<Response> {
		const pagination = new PaginationDto(req.query);
		const query = { name: (req.query.name as string) || undefined, status: (req.query.status as string) || undefined };
		const result = await this.projectsService.getProjects(query, pagination);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}

	async getProjectById(req: Request): Promise<Response> {
		const { projectId } = req.params as any;
		const result = await this.projectsService.getProjectById(projectId);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}

	async createProject(req: Request): Promise<Response> {
		const body = req.body as CreateProjectRequestDto;
		const user = req.user as any;
		const ownerId = user?.id;
		const result = await this.projectsService.createProject(body, ownerId);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().created(result as any);
	}

	async updateProject(req: Request): Promise<Response> {
		const { projectId } = req.params as any;
		const body = req.body as UpdateProjectRequestDto;
		const result = await this.projectsService.updateProject(projectId, body);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}

	async deleteProject(req: Request): Promise<Response> {
		const { projectId } = req.params as any;
		const result = await this.projectsService.deleteProject(projectId);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}
}
