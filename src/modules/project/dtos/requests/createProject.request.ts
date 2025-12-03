export class CreateProjectRequestDto {
    name: string;
    description?: string | null;

    constructor(data: Partial<CreateProjectRequestDto>) {
        this.name = data.name ?? '';
        this.description = data.description ?? null;
    }
}
