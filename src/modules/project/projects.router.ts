import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import express from 'express';
import { StatusCodes } from 'http-status-codes';

import { ProjectsController } from './projects.controller';
import { autoBindUtil } from '@/common';
import authMiddleware from '@/common/middlewares/auth.middleware';
import { validateRequestMiddleware } from '@/common/middlewares/validationRequest.middleware';
import { createApiResponse } from '@/swagger/openAPIResponseBuilders';
import {
	createProjectRequestSchema,
	createProjectRequestValidationSchema,
	updateProjectRequestSchema,
	updateProjectRequestValidationSchema,
	getProjectsRequestSchema,
	getProjectsRequestValidationSchema,
	getProjectByIdRequestSchema,
	getProjectByIdRequestValidationSchema,
	getProjectResponseDtoSchema,
	getProjectsResponseDtoSchema,
} from './dtos/project.schemas';

export const projectsRegistry = new OpenAPIRegistry();

const projectsController = new ProjectsController();
const router = express.Router({ mergeParams: true });
autoBindUtil(projectsController);

projectsRegistry.registerPath({
	method: 'get',
	path: '/projects',
	tags: ['Projects'],
	request: getProjectsRequestSchema,
	responses: createApiResponse(getProjectsResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get('/', validateRequestMiddleware(getProjectsRequestValidationSchema), projectsController.getProjects);

projectsRegistry.registerPath({
	method: 'get',
	path: '/projects/{projectId}',
	tags: ['Projects'],
	request: getProjectByIdRequestSchema,
	responses: createApiResponse(getProjectResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get('/:projectId', validateRequestMiddleware(getProjectByIdRequestValidationSchema), projectsController.getProjectById);

projectsRegistry.registerPath({
	method: 'post',
	path: '/projects',
	tags: ['Projects'],
	request: createProjectRequestSchema,
	responses: createApiResponse(getProjectResponseDtoSchema, 'Success', StatusCodes.CREATED),
});
router.post('/', authMiddleware.verifyToken, validateRequestMiddleware(createProjectRequestValidationSchema), projectsController.createProject);

projectsRegistry.registerPath({
	method: 'put',
	path: '/projects/{projectId}',
	tags: ['Projects'],
	request: updateProjectRequestSchema,
	responses: createApiResponse(getProjectResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.put('/:projectId', authMiddleware.verifyToken, validateRequestMiddleware(updateProjectRequestValidationSchema), projectsController.updateProject);

projectsRegistry.registerPath({
	method: 'delete',
	path: '/projects/{projectId}',
	tags: ['Projects'],
	request: getProjectByIdRequestSchema,
	responses: createApiResponse(null, 'Success', StatusCodes.NO_CONTENT),
});
router.delete('/:projectId', authMiddleware.verifyToken, validateRequestMiddleware(getProjectByIdRequestValidationSchema), projectsController.deleteProject);

export const projectsRouter = router;
