import { Exception } from '@tsed/exceptions';
import { Request, Response } from 'express';

import { CreateBoardRequestDto } from './dto/requests';
import { UpdateBoardRequestDto } from './dto/requests';
import { BoardService } from './board.service';

import { HttpResponseDto, PaginationDto } from '@/common';

export class BoardController {
	constructor(private readonly boardService: BoardService = new BoardService()) {}

	async getBoards(req: Request): Promise<Response> {
		const pagination = new PaginationDto(req.query);
		const query = { projectId: (req.query.projectId as string) || undefined };
		const result = await this.boardService.getBoards(query, pagination);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}

	async getBoardById(req: Request): Promise<Response> {
		const { boardId } = req.params as any;
		const result = await this.boardService.getBoardById(boardId);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}

	async createBoard(req: Request): Promise<Response> {
		const body = req.body as CreateBoardRequestDto;
		const result = await this.boardService.createBoard(body);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().created(result as any);
	}

	async updateBoard(req: Request): Promise<Response> {
		const { boardId } = req.params as any;
		const body = req.body as UpdateBoardRequestDto;
		const result = await this.boardService.updateBoard(boardId, body);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}

	async deleteBoard(req: Request): Promise<Response> {
		const { boardId } = req.params as any;
		const result = await this.boardService.deleteBoard(boardId);
		if (result instanceof Exception) return new HttpResponseDto().exception(result as any);
		return new HttpResponseDto().success(result as any);
	}
}

