export class UpdateProjectRequestDto {
    name?: string | null;
    description?: string | null;

    constructor(data: Partial<UpdateProjectRequestDto>) {
        this.name = data.name ?? null;
        this.description = data.description ?? null;
    }
}
