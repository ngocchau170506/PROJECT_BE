import { projects } from '@/models';

export class GetProjectResponseDto {
    id: string;
    name: string;
    description?: string | null;
    status: string;
    ownerId?: string | null;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(project: Partial<projects> | any) {
        this.id = project?.id ?? '';
        this.name = project?.name ?? '';
        this.description = project?.description ?? null;
        this.status = project?.status ?? 'active';
        this.ownerId = project?.ownerId ?? null;
        this.createdAt = project?.createdAt;
        this.updatedAt = project?.updatedAt;
    }
}
