import z from 'zod';
import { PaginationSchema } from '@/common';
import { ZodValidationSchema } from '@/common/middlewares/validationRequest.middleware';

export const projectBaseSchema = z.object({
    id: z.string().uuid(),
    name: z.string(),
    description: z.string().nullable().optional(),
    status: z.string(),
    ownerId: z.string().uuid().nullable().optional(),
    createdAt: z.date().optional(),
    updatedAt: z.date().optional(),
});

export const getProjectsResponseDtoSchema = z.object({
    projects: z.array(projectBaseSchema),
    total: z.number(),
});

export const getProjectResponseDtoSchema = projectBaseSchema;

// Requests
export const createProjectRequestBody = z
    .object({
        name: z.string(),
        description: z.string().nullable().optional(),
    })
    .strict();

export const updateProjectRequestBody = z
    .object({
        name: z.string().optional(),
        description: z.string().nullable().optional(),
    })
    .strict();

export const getProjectsRequestQuery = z
    .object({
        name: z.string().optional(),
        status: z.string().optional(),
    })
    .extend(PaginationSchema)
    .strict();

export const getProjectByIdParams = z.object({ projectId: z.string().uuid() }).strict();

export const createProjectRequestSchema = {
    body: {
        description: 'Create project',
        content: {
            'application/json': {
                schema: createProjectRequestBody,
            },
        },
    },
};
export const createProjectRequestValidationSchema: ZodValidationSchema = { body: createProjectRequestBody };

export const updateProjectRequestSchema = {
    body: {
        description: 'Update project',
        content: {
            'application/json': {
                schema: updateProjectRequestBody,
            },
        },
    },
    params: getProjectByIdParams,
};
export const updateProjectRequestValidationSchema: ZodValidationSchema = { body: updateProjectRequestBody, params: getProjectByIdParams };

export const getProjectsRequestSchema = { query: getProjectsRequestQuery };
export const getProjectsRequestValidationSchema: ZodValidationSchema = { query: getProjectsRequestQuery };

export const getProjectByIdRequestSchema = { params: getProjectByIdParams };
export const getProjectByIdRequestValidationSchema: ZodValidationSchema = { params: getProjectByIdParams };
