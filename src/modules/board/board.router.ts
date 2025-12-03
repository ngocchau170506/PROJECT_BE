import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import express from 'express';
import { StatusCodes } from 'http-status-codes';

import { BoardController } from './board.controller';
import { autoBindUtil, validateRequestMiddleware } from '@/common';
import authMiddleware from '@/common/middlewares/auth.middleware';
import { createApiResponse } from '@/swagger/openAPIResponseBuilders';
import {
	createBoardRequestSchema,
	createBoardRequestValidationSchema,
	updateBoardRequestSchema,
	updateBoardRequestValidationSchema,
	getBoardsRequestSchema,
	getBoardsRequestValidationSchema,
	getBoardByIdRequestSchema,
	getBoardByIdRequestValidationSchema,
	getBoardResponseDtoSchema,
	getBoardsResponseDtoSchema,
} from './dto';

export const boardRegistry = new OpenAPIRegistry();

const boardController = new BoardController();
const router = express.Router({ mergeParams: true });
autoBindUtil(boardController);

boardRegistry.registerPath({
	method: 'get',
	path: '/boards',
	tags: ['Boards'],
	request: getBoardsRequestSchema,
	responses: createApiResponse(getBoardsResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get('/', validateRequestMiddleware(getBoardsRequestValidationSchema), boardController.getBoards);

boardRegistry.registerPath({
	method: 'get',
	path: '/boards/{boardId}',
	tags: ['Boards'],
	request: getBoardByIdRequestSchema,
	responses: createApiResponse(getBoardResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get('/:boardId', validateRequestMiddleware(getBoardByIdRequestValidationSchema), boardController.getBoardById);

boardRegistry.registerPath({
	method: 'post',
	path: '/boards',
	tags: ['Boards'],
	request: createBoardRequestSchema,
	responses: createApiResponse(getBoardResponseDtoSchema, 'Success', StatusCodes.CREATED),
});
router.post('/', authMiddleware.verifyToken, validateRequestMiddleware(createBoardRequestValidationSchema), boardController.createBoard);

boardRegistry.registerPath({
	method: 'put',
	path: '/boards/{boardId}',
	tags: ['Boards'],
	request: updateBoardRequestSchema,
	responses: createApiResponse(getBoardResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.put('/:boardId', authMiddleware.verifyToken, validateRequestMiddleware(updateBoardRequestValidationSchema), boardController.updateBoard);

boardRegistry.registerPath({
	method: 'delete',
	path: '/boards/{boardId}',
	tags: ['Boards'],
	request: getBoardByIdRequestSchema,
	responses: createApiResponse(null, 'Success', StatusCodes.NO_CONTENT),
});
router.delete('/:boardId', authMiddleware.verifyToken, validateRequestMiddleware(getBoardByIdRequestValidationSchema), boardController.deleteBoard);

export const boardRouter = router;

