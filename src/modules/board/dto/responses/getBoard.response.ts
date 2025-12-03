import { boards } from '@/models';

export class GetBoardResponseDto {
  id: string;
  name: string;
  projectId: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(board: Partial<boards> | any) {
    this.id = board?.id ?? '';
    this.name = board?.name ?? '';
    this.projectId = board?.projectId ?? '';
    this.createdAt = board?.createdAt;
    this.updatedAt = board?.updatedAt;
  }
}
