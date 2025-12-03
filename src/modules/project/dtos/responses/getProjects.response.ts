import { GetProjectResponseDto } from './getProject.response';

export class GetProjectsResponseDto {
    projects: GetProjectResponseDto[];
    total: number;

    constructor(projects: GetProjectResponseDto[], total: number) {
        this.projects = projects;
        this.total = total;
    }
}
