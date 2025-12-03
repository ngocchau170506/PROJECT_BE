import { Prisma, users } from '@prisma/client';
import { Exception } from '@tsed/exceptions';
import { genSalt, hash } from 'bcrypt';
import { StatusCodes } from 'http-status-codes';


import { AuthRepository } from '../auth/auth.repository';

import {
    GetUserByUserIdRequestDto,
    GetUserResponseDto,
    GetUsersRequestDto,
    GetUsersResponseDto,
    UpdateMyInformationRequestDto,
    UpdateMyPasswordRequestDto,
    UserInformationDto,
} from './dtos';
import { UsersRepository } from './users.repository';

import {
    HttpResponseBodySuccessDto,
    NotFoundException,
    ObjectComparerDto,
    OptionalException,
    PaginationDto,
    PaginationUtils,
} from '@/common';

export class UsersService {
    constructor(
        private readonly authRepository: AuthRepository = new AuthRepository(),
        private readonly usersRepository: UsersRepository = new UsersRepository(),
    ) { }

    async getUsers(
        getUsersRequest: GetUsersRequestDto,
        pagination: PaginationDto,
    ): Promise<HttpResponseBodySuccessDto<GetUsersResponseDto[]>> {
        const { name, status } = getUsersRequest;
        const paginationUtils = new PaginationUtils().extractSkipTakeFromPagination(
            pagination,
        );
        const [users, totalUsers] = await this.usersRepository.findUsers({
            name: name,
            status: status,
            skip: 1,
            take: 10,
        });

        const userResponse = users.map((user) => new GetUsersResponseDto(user));
        return {
            success: true,
            data: userResponse,
            pagination:
                paginationUtils.convertPaginationResponseDtoFromTotalRecords(totalUsers),
        };
    }

    async getUserByUserId(
        getUserByUserIdRequestDto: GetUserByUserIdRequestDto,
    ): Promise<HttpResponseBodySuccessDto<GetUserResponseDto>> {
        const { userId, status } = getUserByUserIdRequestDto;
        const user = await this.usersRepository.findUser({
            userId: userId,
            userStatus: status,
        });

        if (!user) {
            throw new NotFoundException('userId');
        }

        return {
            success: true,
            data: new GetUserResponseDto(user),
        };
    }

    async getMyInformation(
        myInformationDto: UserInformationDto,
    ): Promise<HttpResponseBodySuccessDto<GetUserResponseDto>> {
        const user = await this.usersRepository.findUser({ userId: myInformationDto.id });
        if (!user) {
            throw new NotFoundException('user');
        }

        return {
            success: true,
            data: new GetUserResponseDto(user),
        };
    }
    async createUser(data: Prisma.usersCreateInput)
        : Promise<HttpResponseBodySuccessDto<GetUserResponseDto>> {
        // kiểm tra email trùng
        const existed = await this.usersRepository.findUser({ email: data.email });
        if (existed) {
            throw new OptionalException(StatusCodes.CONFLICT, 'Email already exists');
        }

        const newUser = await this.usersRepository.createUser({ user: data });

        return {
            success: true,
            data: new GetUserResponseDto(newUser),
        };
    }
    async updateUser(
        userId: string,
        updateUserData: Prisma.usersUpdateManyMutationInput,
    ): Promise<HttpResponseBodySuccessDto<GetUserResponseDto> | Exception> {
        const found = await this.usersRepository.findUser({ userId });
        if (!found) {
            throw new NotFoundException('userId');
        }

        if (Object.keys(updateUserData).length === 0) {
            return new OptionalException(StatusCodes.UNPROCESSABLE_ENTITY, 'No fields to update');
        }

        const updated = await this.usersRepository.updateUser({
            userId,
            user: updateUserData,
        });

        return {
            success: true,
            data: new GetUserResponseDto(updated),
        };
    }


    async updateMyInformation(
        updateMyInformationRequestDto: UpdateMyInformationRequestDto,
        myInformationDto: UserInformationDto,
    ): Promise<HttpResponseBodySuccessDto<GetUserResponseDto> | Exception> {
        const updateUserData = new ObjectComparerDto<users>(
            myInformationDto as any,
        ).getUpdatedFields<Prisma.usersUpdateManyMutationInput>(
            updateMyInformationRequestDto,
        );
        if (Object.keys(updateUserData).length === 0) {
            return new OptionalException(
                StatusCodes.UNPROCESSABLE_ENTITY,
                'No fields to update',
            );
        }

        const updatedUser = await this.usersRepository.updateUser({
            userId: myInformationDto.id,
            user: updateUserData,
        });

        return {
            success: true,
            data: new GetUserResponseDto(updatedUser),
        };
    }

    async updateMyPassword(
        updateMyPasswordRequestDto: UpdateMyPasswordRequestDto,
        myInformationDto: UserInformationDto,
    ): Promise<HttpResponseBodySuccessDto<GetUserResponseDto> | Exception> {
        const { newPassword } = updateMyPasswordRequestDto;
        // find account by email, then ensure it belongs to the current user
        const account = await this.authRepository.findAccount({
            email: myInformationDto.email,
        });

        if (account && account.userId !== myInformationDto.id) {
            // account exists but belongs to another user
            throw new OptionalException(StatusCodes.FORBIDDEN, 'Account mismatch');
        }

        const salt = await genSalt(10);
        const hashedPassword = await hash(newPassword, salt);

        if (!account) {
            const account: Prisma.accountsCreateInput = {
                salt: salt,
                password: hashedPassword,
                user: {
                    connect: {
                        id: myInformationDto.id,
                    },
                },
            };

            await this.authRepository.createAccount({
                accounts: account,
            });
        }

        await this.authRepository.updatePassword({
            userId: myInformationDto.id,
            salt: salt,
            password: hashedPassword,
        });

        const user = await this.usersRepository.findUser({ userId: myInformationDto.id });
        if (!user) {
            throw new NotFoundException('user');
        }

        return {
            success: true,
            data: new GetUserResponseDto(user),
        };
    }
    async deleteUser(userId: string)
        : Promise<HttpResponseBodySuccessDto<GetUserResponseDto>> {
        const found = await this.usersRepository.findUser({ userId });
        if (!found) {
            throw new NotFoundException('userId');
        }

        const deleted = await this.usersRepository.deleteUser({ userId });

        return {
            success: true,
            data: new GetUserResponseDto(deleted),
        };
    }

}
// import { success } from 'zod';
// import { AuthRepository } from '../auth/auth.repository';
// import { UsersRepository } from './users.repository';
// import { Prisma } from '@prisma/client';
// import { genSalt, hash } from 'bcrypt';
// import { xContentTypeOptions } from 'helmet';
// export class UsersService {
//     constructor(
//         private readonly authRepository = new AuthRepository(),
//         private readonly usersRepository = new UsersRepository(),
//     ) { }
//     async getUsers(
//         name?: string,
//         status?: string,
//         skip: number = 0,
//         take: number = 10
//     ) {
//         const [users, total] = await this.usersRepository.findUsers({
//             name,
//             status: status as any,
//             skip,
//             take
//         })
//         return {
//             isSuccess: true,
//             data: users,
//             total,
//         }
//     }
//     async getUserById(userId: string) {
//         const user = await this.usersRepository.findUser({ userId });
//         if (!user) {
//             throw new Error('User not found');
//         }
//         return {
//             success: true,
//             data: user,
//         }
//     }
//     async getMyInformation(userId: string) {
//         const user = await this.usersRepository.findUser({ userId });
//         if (!user) {
//             throw new Error('User not found');
//         }
//         return {
//             success: true,
//             data: user,
//         }
//     }
//     async createUser(data: Prisma.usersCreateInput) {
//         const existed = await this.usersRepository.findUser({ email: data.email } as any);
//         if (existed) {
//             throw new Error('Email already exists');
//         }
//         const newUser = await this.usersRepository.createUser({ user: data });
//         return {
//             success: true,
//             data: newUser,
//         }
//     }
//     async updateUser(
//         userId: string,
//         updateUserData: Prisma.usersUpdateManyMutationInput,
//     ) {
//         const found = await this.usersRepository.findUser({ userId });
//         if (!found) {
//             throw new Error('not find userId');
//         }
//         const updated = await this.usersRepository.updateUser({
//             userId,
//             user: updateUserData,
//         })
//         return {
//             success: true,
//             data: updated,
//         }

//     }
//     async updateMyPassword(
//         userId: string,
//         newPassword: string,
//     ) {
//         const account = await this.authRepository.findAccount({ userId } as any)
//         const salt = await genSalt(10);
//         const hashedPassword = await hash(newPassword, salt);
//         if (!account) {
//             const account: Prisma.accountsCreateInput = {
//                 salt: salt,
//                 password: hashedPassword,
//                 user: {
//                     connect: {
//                         id: userId,
//                     }
//                 }
//             }
//             await this.authRepository.createAccount({
//                 accounts: account,
//             })

//         }
//         else await this.authRepository.updatePassword({
//             userId,
//             salt,
//             password: hashedPassword,
//         })
//         const user = await this.usersRepository.findUser({ userId });
//         return {
//             success: true,
//             data: user,
//         }

//     }
//     async deleteUser(
//         userId: string
//     ){
//         const found = await this.usersRepository.findUser({ userId});
//         if(!found){
//             throw new Error('not find userId');
//         }
//         const deleted = await this.usersRepository.deleteUser({ userId});
//         return {
//             success: true,
//             data: deleted,
//         }
//     }
// }
