export class UpdateBoardRequestDto {
  name?: string;

  constructor(data: Partial<UpdateBoardRequestDto>) {
    this.name = data.name ?? undefined;
  }
}
