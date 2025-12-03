import z from 'zod';
import { PaginationSchema } from '@/common';
import { ZodValidationSchema } from '@/common/middlewares/validationRequest.middleware';

export const boardBaseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  projectId: z.string().uuid(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const getBoardsResponseDtoSchema = z.object({
  boards: z.array(boardBaseSchema),
  total: z.number(),
});

export const getBoardResponseDtoSchema = boardBaseSchema;

// Requests
export const createBoardRequestBody = z
  .object({
    name: z.string(),
    projectId: z.string().uuid(),
  })
  .strict();

export const updateBoardRequestBody = z
  .object({
    name: z.string().optional(),
  })
  .strict();

export const getBoardsRequestQuery = z
  .object({
    projectId: z.string().uuid().optional(),
  })
  .extend(PaginationSchema)
  .strict();

export const getBoardByIdParams = z.object({ boardId: z.string().uuid() }).strict();

export const createBoardRequestSchema = {
  body: {
    description: 'Create board',
    content: {
      'application/json': {
        schema: createBoardRequestBody,
      },
    },
  },
};
export const createBoardRequestValidationSchema: ZodValidationSchema = { body: createBoardRequestBody };

export const updateBoardRequestSchema = {
  body: {
    description: 'Update board',
    content: {
      'application/json': {
        schema: updateBoardRequestBody,
      },
    },
  },
  params: getBoardByIdParams,
};
export const updateBoardRequestValidationSchema: ZodValidationSchema = { body: updateBoardRequestBody, params: getBoardByIdParams };

export const getBoardsRequestSchema = { query: getBoardsRequestQuery };
export const getBoardsRequestValidationSchema: ZodValidationSchema = { query: getBoardsRequestQuery };

export const getBoardByIdRequestSchema = { params: getBoardByIdParams };
export const getBoardByIdRequestValidationSchema: ZodValidationSchema = { params: getBoardByIdParams };
