import { autoBindUtil } from '@/common';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import express from 'express';
import { NotificationsController } from './notifications.controller';
import { z } from 'zod';
import { createApiResponse } from '../../common/ApiResponseBuilders';
import { StatusCodes } from 'http-status-codes';
import { getUserResponseDtoSchema } from '../users/dtos';

const notificationsController = new NotificationsController();

export const notificationsRegistry = new OpenAPIRegistry();

const router = express.Router({ mergeParams: true });
autoBindUtil(notificationsController);

notificationsRegistry.registerPath({
    method: 'get',
    path: '/notifications',
    tags: ['Notifications'],
    responses: createApiResponse(getUserResponseDtoSchema, 'Success', StatusCodes.OK),
});

export const notificationsRouter = router;
