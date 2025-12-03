import { Exception } from '@tsed/exceptions';
import { Request, Response } from 'express';



import {
	GetUserByUserIdRequestDto,
	GetUserResponseDto,
	GetUsersRequestDto,
	GetUsersResponseDto,
	UpdateMyInformationRequestDto,
	UpdateMyPasswordRequestDto,
	UserInformationDto,
} from './dtos';
import { UsersService } from './users.service';

import { HttpResponseDto, PaginationDto } from '@/common';

export class UsersController {
	constructor(private readonly usersService: UsersService = new UsersService()) {}

	async getUsers(req: Request): Promise<Response> {
		const getUsersRequest: GetUsersRequestDto = new GetUsersRequestDto(req.query);
		const pagination: PaginationDto = new PaginationDto(req.query);

		const result = await this.usersService.getUsers(getUsersRequest, pagination);
		if (result instanceof Exception) {
			return new HttpResponseDto().exception(result);
		}
		return new HttpResponseDto().success<GetUsersResponseDto[]>(result);
	}

	async getUserByUserId(req: Request): Promise<Response> {
		const { userId } = req.params;

		const getUserByUserIdRequestDto = new GetUserByUserIdRequestDto(
			userId,
			req.query,
		);

		const result = await this.usersService.getUserByUserId(getUserByUserIdRequestDto);
		if (result instanceof Exception) {
			return new HttpResponseDto().exception(result);
		}
		return new HttpResponseDto().success<GetUserResponseDto>(result);
	}

	async getMyInformation(req: Request): Promise<Response> {
		const myInformationDto = req.user as UserInformationDto;
		const result = await this.usersService.getMyInformation(myInformationDto);
		if (result instanceof Exception) {
			return new HttpResponseDto().exception(result);
		}
		return new HttpResponseDto().success<GetUserResponseDto>(result);
	}

	async updateMyInformation(req: Request): Promise<Response> {
		const updateMyInformationRequestDto = new UpdateMyInformationRequestDto(
			req.query,
		);
		const myInformationDto = req.user as UserInformationDto;
		const result = await this.usersService.updateMyInformation(
			updateMyInformationRequestDto,
			myInformationDto,
		);
		if (result instanceof Exception) {
			return new HttpResponseDto().exception(result);
		}
		return new HttpResponseDto().success<GetUserResponseDto>(result);
	}

	async updateMyPassword(req: Request): Promise<Response> {
		const updateMyPasswordRequestDto = new UpdateMyPasswordRequestDto(req.body);
		const myInformationDto = req.user as UserInformationDto;
		const result = await this.usersService.updateMyPassword(
			updateMyPasswordRequestDto,
			myInformationDto,
		);
		if (result instanceof Exception) {
			return new HttpResponseDto().exception(result);
		}
		return new HttpResponseDto().success<GetUserResponseDto>(result);
	}
}

// chưa có dto

// import { Request, Response } from "express";
// import { UsersService } from "./users.service";

// export class UsersController {
//   constructor(private readonly usersService: UsersService = new UsersService()) {}

//   // 🟢 Lấy danh sách user (có phân trang và lọc)
//   async getUsers(req: Request, res: Response) {
//     try {
//       const { name, status, skip = 0, take = 10 } = req.query;

//       const result = await this.usersService.getUsers(
//         name as string,
//         status as string,
//         Number(skip),
//         Number(take)
//       );

//       return res.status(200).json({
//         success: true,
//         message: "Get users successfully",
//         ...result,
//       });
//     } catch (error: any) {
//       return res.status(400).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Lấy thông tin user theo ID
//   async getUserByUserId(req: Request, res: Response) {
//     try {
//       const { userId } = req.params;
//       const result = await this.usersService.getUserByUserId(userId);

//       return res.status(200).json({
//         success: true,
//         message: "Get user successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(404).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Lấy thông tin của chính mình (nếu có auth middleware)
//   async getMyInformation(req: Request, res: Response) {
//     try {
//       const userId = (req.user as any)?.id || (req.query.userId as string);
//       const result = await this.usersService.getMyInformation(userId);

//       return res.status(200).json({
//         success: true,
//         message: "Get my information successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(404).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Cập nhật thông tin người dùng
//   async updateMyInformation(req: Request, res: Response) {
//     try {
//       const userId = (req.user as any)?.id || (req.query.userId as string);
//       const updateData = req.body;

//       const result = await this.usersService.updateUser(userId, updateData);

//       return res.status(200).json({
//         success: true,
//         message: "Update my information successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(400).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Đổi mật khẩu
//   async updateMyPassword(req: Request, res: Response) {
//     try {
//       const { userId, newPassword } = req.body;
//       const result = await this.usersService.updateMyPassword(userId, newPassword);

//       return res.status(200).json({
//         success: true,
//         message: "Password updated successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(400).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Xóa user
//   async deleteUser(req: Request, res: Response) {
//     try {
//       const { userId } = req.params;
//       const result = await this.usersService.deleteUser(userId);

//       return res.status(200).json({
//         success: true,
//         message: "User deleted successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(404).json({ success: false, message: error.message });
//     }
//   }
// }
// import { UsersService } from "./users.service";
// import { Request, Response } from "express";
// export class UsersController {
// 	constructor(private readonly usersService: UsersService = new UsersService()) {}
// 	async getUsers( req: Request, res: Response) {
// 		try{
// 			const { name, status, skip = 0, take = 10 } = req.query;
// 			const result = await this.usersService.getUsers(
// 				name as string,
// 				status as string,
// 				Number(skip),
// 				Number(take)
// 			)
// 			return res.status(200).json({
// 				success: true,
// 				message: "Get users successfully",
// 				...result,
// 			})

			
// 		}
// 		catch(er: any){
// 			return res.status(400).json({ success: false, message: er.message });
// 		}
// 	}
	
//   // 🟢 Lấy thông tin user theo ID
//   async getUserByUserId(req: Request, res: Response) {
//     try {
//       const { userId } = req.params;
//       const result = await this.usersService.getUserById(userId);

//       return res.status(200).json({
//         success: true,
//         message: "Get user successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(404).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Lấy thông tin của chính mình (nếu có auth middleware)
//   async getMyInformation(req: Request, res: Response) {
//     try {
//       const userId = (req.user as any)?.id || (req.query.userId as string);
//       const result = await this.usersService.getMyInformation(userId);

//       return res.status(200).json({
//         success: true,
//         message: "Get my information successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(404).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Cập nhật thông tin người dùng
//   async updateMyInformation(req: Request, res: Response) {
//     try {
//       const userId = (req.user as any)?.id || (req.query.userId as string);
//       const updateData = req.body;

//       const result = await this.usersService.updateUser(userId, updateData);

//       return res.status(200).json({
//         success: true,
//         message: "Update my information successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(400).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Đổi mật khẩu
//   async updateMyPassword(req: Request, res: Response) {
//     try {
//       const { userId, newPassword } = req.body;
//       const result = await this.usersService.updateMyPassword(userId, newPassword);

//       return res.status(200).json({
//         success: true,
//         message: "Password updated successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(400).json({ success: false, message: error.message });
//     }
//   }

//   // 🟢 Xóa user
//   async deleteUser(req: Request, res: Response) {
//     try {
//       const { userId } = req.params;
//       const result = await this.usersService.deleteUser(userId);

//       return res.status(200).json({
//         success: true,
//         message: "User deleted successfully",
//         data: result.data,
//       });
//     } catch (error: any) {
//       return res.status(404).json({ success: false, message: error.message });
//     }
//   }
// }
