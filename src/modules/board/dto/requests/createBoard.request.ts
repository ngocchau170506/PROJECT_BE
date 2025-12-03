export class CreateBoardRequestDto {
  name: string;
  projectId: string;

  constructor(data: Partial<CreateBoardRequestDto>) {
    this.name = data.name ?? '';
    this.projectId = data.projectId ?? '';
  }
}
