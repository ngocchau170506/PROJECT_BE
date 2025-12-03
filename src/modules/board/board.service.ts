import { Prisma } from '@prisma/client';
import { NotFoundException } from '@/common';
import { BoardRepository } from './board.repository';
import { CreateBoardRequestDto } from './dto/requests';
import { UpdateBoardRequestDto } from './dto/requests';
import { GetBoardResponseDto } from './dto/responses';
import { HttpResponseBodySuccessDto, PaginationDto, PaginationUtils } from '@/common';

export class BoardService {
	constructor(private readonly boardRepository: BoardRepository = new BoardRepository()) {}

	async getBoards(query: { projectId?: string }, pagination: PaginationDto): Promise<HttpResponseBodySuccessDto<GetBoardResponseDto[]>> {
		const { projectId } = query;
		const paginationUtils = new PaginationUtils().extractSkipTakeFromPagination(pagination) as any;
		const { skip, take } = paginationUtils;

		const [boards, total] = await this.boardRepository.findBoards({ projectId, skip, take });

		const data = boards.map((b) => new GetBoardResponseDto(b));
		return {
			success: true,
			data,
			pagination: paginationUtils.convertPaginationResponseDtoFromTotalRecords(total),
		};
	}

	async getBoardById(id: string): Promise<HttpResponseBodySuccessDto<GetBoardResponseDto>> {
		const board = await this.boardRepository.findBoardById(id);
		if (!board) throw new NotFoundException('board');
		return { success: true, data: new GetBoardResponseDto(board) };
	}

	async createBoard(data: CreateBoardRequestDto): Promise<HttpResponseBodySuccessDto<GetBoardResponseDto>> {
		const createData: Prisma.boardsCreateInput = {
			name: data.name,
			projectId: data.projectId,
		} as any;

		const created = await this.boardRepository.createBoard(createData);
		return { success: true, data: new GetBoardResponseDto(created) };
	}

	async updateBoard(id: string, data: UpdateBoardRequestDto): Promise<HttpResponseBodySuccessDto<GetBoardResponseDto>> {
		const board = await this.boardRepository.findBoardById(id);
		if (!board) throw new NotFoundException('board');

		const updateData: Prisma.boardsUpdateInput = {
			name: data.name ?? undefined,
		} as any;

		const updated = await this.boardRepository.updateBoard({ id, data: updateData });
		return { success: true, data: new GetBoardResponseDto(updated) };
	}

	async deleteBoard(id: string): Promise<HttpResponseBodySuccessDto<GetBoardResponseDto>> {
		const board = await this.boardRepository.findBoardById(id);
		if (!board) throw new NotFoundException('board');

		const deleted = await this.boardRepository.deleteBoard(id);
		return { success: true, data: new GetBoardResponseDto(deleted) };
	}
}
