import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import express from 'express';
import { StatusCodes } from 'http-status-codes';

import {
	getUserByUserIdRequestSchema,
	getUserResponseDtoSchema,
	getUsersRequestSchema,
	getUsersRequestValidationSchema,
	getUsersResponseDtoSchema,
	updateMyInformationRequestSchema,
	updateMyInformationRequestValidationSchema,
	updateMyPasswordRequestSchema,
	updateMyPasswordRequestValidationSchema,
} from './dtos';
import { UsersController } from './users.controller';

import { autoBindUtil, validateRequestMiddleware } from '@/common';
import authMiddleware from '@/common/middlewares/auth.middleware';
import { createApiResponse } from '@/swagger/openAPIResponseBuilders';

const usersController = new UsersController();

export const usersRegistry = new OpenAPIRegistry();

const router = express.Router({ mergeParams: true });
autoBindUtil(usersController);

usersRegistry.registerPath({
	method: 'get',
	path: '/users',
	tags: ['Users'],
	request: getUsersRequestSchema,
	responses: createApiResponse(getUsersResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get(
	'/',
	authMiddleware.verifyToken,
	validateRequestMiddleware(getUsersRequestValidationSchema),
	usersController.getUsers,
);

usersRegistry.registerPath({
	method: 'get',
	path: '/users/{userId}',
	tags: ['Users'],
	request: getUserByUserIdRequestSchema,
	responses: createApiResponse(getUserResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get('/:userId', authMiddleware.verifyToken, usersController.getUserByUserId);

usersRegistry.registerPath({
	method: 'get',
	path: '/users/me',
	tags: ['Users'],
	responses: createApiResponse(getUserResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.get(
	'/users/me',
	authMiddleware.verifyToken,
	usersController.getMyInformation,
);

usersRegistry.registerPath({
	method: 'put',
	path: '/users/me',
	tags: ['Users'],
	request: updateMyInformationRequestSchema,
	responses: createApiResponse(getUserResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.put(
	'/users/me',
	authMiddleware.verifyToken,
	validateRequestMiddleware(updateMyInformationRequestValidationSchema),
	usersController.updateMyInformation,
);

usersRegistry.registerPath({
	method: 'patch',
	path: '/users/me/change-password',
	tags: ['Users'],
	request: updateMyPasswordRequestSchema,
	responses: createApiResponse(getUserResponseDtoSchema, 'Success', StatusCodes.OK),
});
router.patch(
	'/users/me/change-password',
	authMiddleware.verifyToken,
	validateRequestMiddleware(updateMyPasswordRequestValidationSchema),
	usersController.updateMyPassword,
);

export const usersRouter = router;
// import express from "express";
// import { UsersController } from "./users.controller";
// import authMiddleware from "@/common/middlewares/auth.middleware"; // nếu bạn có middleware xác thực

// const router = express.Router();
// const usersController = new UsersController();

// // 🟢 Lấy danh sách user (GET /users)
// router.get(
//   "/",
//   authMiddleware.verifyToken, // có thể bỏ tạm nếu chưa làm auth
//   (req, res) => usersController.getUsers(req, res)
// );

// // 🟢 Lấy user theo ID (GET /users/:userId)
// router.get(
//   "/:userId",
//   authMiddleware.verifyToken,
//   (req, res) => usersController.getUserByUserId(req, res)
// );

// // 🟢 Lấy thông tin bản thân (GET /users/me)
// router.get(
//   "/me",
//   authMiddleware.verifyToken,
//   (req, res) => usersController.getMyInformation(req, res)
// );

// // 🟢 Cập nhật thông tin cá nhân (PUT /users/me)
// router.put(
//   "/me",
//   authMiddleware.verifyToken,
//   (req, res) => usersController.updateMyInformation(req, res)
// );

// // 🟢 Đổi mật khẩu (PATCH /users/me/change-password)
// router.patch(
//   "/me/change-password",
//   authMiddleware.verifyToken,
//   (req, res) => usersController.updateMyPassword(req, res)
// );

// // 🟢 Xóa user (DELETE /users/:userId)
// router.delete(
//   "/:userId",
//   authMiddleware.verifyToken,
//   (req, res) => usersController.deleteUser(req, res)
// );

// export const usersRouter = router;
