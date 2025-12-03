import { PrismaService } from '../database';
import { users } from '../../models/modelSchema/usersSchema';
import { PaginationUtils } from '@/common/utils/pagination.utils';
import { Prisma, UserStatusEnum } from '@prisma/client';

export class UsersRepository {
	constructor(private readonly prismaService = new PrismaService()) { }

	async findUsers({
		name,
		status,
		skip,
		take,
	}: {
		name?: string;
		status?: UserStatusEnum;
		skip: number;
		take: number;
	}): Promise<[users[], number]> {
		return Promise.all([
			this.prismaService.users.findMany({
				where: {
					name: name,
					status: status,
				},
				skip: skip,
				take: take,
			}),
			this.prismaService.users.count({
				where: {
					name: name,
					status: status,
				},
			}),
		]);
	}

	async findUser({
		userId,
		email,
		userStatus,
	}: {
		userId?: string;
		email?: string;
		userStatus?: UserStatusEnum;
	}): Promise<users | null> {
		return this.prismaService.users.findFirst({
			where: {
				id: userId,
				email: email,
				status: userStatus,
			},
		});
	};
	async createUser({
		user,
	}: {
		user: Prisma.usersCreateInput;
	}): Promise<users> {
		return this.prismaService.users.create({
			data: user,
		});
	}

	async updateUser({
		userId,
		user,
	}: {
		userId: string;
		user: Prisma.usersUpdateManyMutationInput;
	}): Promise<users> {
		const { id, ...userData } = user;
		return this.prismaService.users.update({
			where: { id: userId },
			data: userData,
		});
	};
	async deleteUser({
		userId,
	}: {
		userId: string;
	}): Promise<users> {
		return this.prismaService.users.delete({
			where: { id: userId },
		});
	}



}
// import { PrismaService } from "../database";
// import { users } from "../../models/modelSchema/usersSchema";
// import { Prisma, UserStatusEnum } from "@prisma/client";
// import { PaginationUtils } from '@/common/utils/pagination.utils';


// export class UsersRepository {
//     constructor(private readonly prismaService = new PrismaService()) { }
//     async findUsers({
//         name,
//         status,
//         skip,
//         take }: {
//             name?: string;
//             status?: UserStatusEnum;
//             skip: number;
//             take: number;

//         }): Promise<[users[], number]> {
//         return Promise.all([
//             this.prismaService.users.findMany({
//                 where: {
//                     name: name,
//                     status: status,
//                 },
//                 skip: skip,
//                 take: take,
//             }),
//             this.prismaService.users.count({
//                 where: {
//                     name: name,
//                     status: status,
//                 }
//             })
//         ]);

//     }
//     async findUser({
//         userId,
//         email,
//         userStatus
//     }: {
//         userId: string,
//         email?: string,
//         userStatus?: UserStatusEnum
//     }): Promise<users | null> {
//         return this.prismaService.users.findFirst({
//             where: {
//                 id: userId,
//                 email: email,
//                 status: userStatus
//             }
//         })

//     }
//     async createUser({
//         user
//     }: {
//         user: Prisma.usersCreateInput
//     }): Promise<users> {
//         return this.prismaService.users.create({
//             data: user
//         })
//     }
//     async updateUser({
//         userId,
//         user
//     }: {
//         userId: string,
//         user: Prisma.usersUpdateManyMutationInput

//     }

//     ): Promise<users> {
//         const { id, ...userData } = user;
//         return this.prismaService.users.update({
//             where: {
//                 id: userId
//             },
//             data: userData
//         });

//     }
//     async deleteUser({
//         userId

//     } : {
//         userId: string
//     }): Promise<users>{
//         return this.prismaService.users.delete({
//             where: { id: userId }
//         })
//     }
// }

