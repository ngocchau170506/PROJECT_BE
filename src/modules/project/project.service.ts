import { Prisma } from '@prisma/client';
import { NotFoundException } from '@/common';
import { ProjectsRepository } from './projects.repository';
import { CreateProjectRequestDto } from './dtos/requests/createProject.request';
import { UpdateProjectRequestDto } from './dtos/requests/updateProject.request';
import { GetProjectResponseDto } from './dtos/responses/getProject.response';
import { HttpResponseBodySuccessDto, PaginationDto, PaginationUtils } from '@/common';

export class ProjectsService {
	constructor(private readonly projectsRepository: ProjectsRepository = new ProjectsRepository()) {}

	async getProjects(query: { name?: string; status?: string }, pagination: PaginationDto): Promise<HttpResponseBodySuccessDto<GetProjectResponseDto[]>> {
		const { name, status } = query;
		const paginationUtils = new PaginationUtils().extractSkipTakeFromPagination(pagination) as any;
		const { skip, take } = paginationUtils;

		const [projects, total] = await this.projectsRepository.findProjects({ name, status, skip, take });

		const data = projects.map((p) => new GetProjectResponseDto(p));
		return {
			success: true,
			data,
			pagination: paginationUtils.convertPaginationResponseDtoFromTotalRecords(total),
		};
	}

	async getProjectById(id: string): Promise<HttpResponseBodySuccessDto<GetProjectResponseDto>> {
		const project = await this.projectsRepository.findProjectById(id);
		if (!project) throw new NotFoundException('project');
		return { success: true, data: new GetProjectResponseDto(project) };
	}

	async createProject(data: CreateProjectRequestDto, ownerId?: string): Promise<HttpResponseBodySuccessDto<GetProjectResponseDto>> {
		const createData: Prisma.projectsCreateInput = {
			name: data.name,
			description: data.description ?? null,
			ownerId: ownerId ?? null,
		} as any;

		const created = await this.projectsRepository.createProject(createData);
		return { success: true, data: new GetProjectResponseDto(created) };
	}

	async updateProject(id: string, data: UpdateProjectRequestDto): Promise<HttpResponseBodySuccessDto<GetProjectResponseDto>> {
		const project = await this.projectsRepository.findProjectById(id);
		if (!project) throw new NotFoundException('project');

		const updateData: Prisma.projectsUpdateInput = {
			name: data.name ?? undefined,
			description: data.description ?? undefined,
		} as any;

		const updated = await this.projectsRepository.updateProject({ id, data: updateData });
		return { success: true, data: new GetProjectResponseDto(updated) };
	}

	async deleteProject(id: string): Promise<HttpResponseBodySuccessDto<GetProjectResponseDto>> {
		const project = await this.projectsRepository.findProjectById(id);
		if (!project) throw new NotFoundException('project');

		const deleted = await this.projectsRepository.deleteProject(id);
		return { success: true, data: new GetProjectResponseDto(deleted) };
	}
}

