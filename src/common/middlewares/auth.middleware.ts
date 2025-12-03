import { jwtConfig } from "@/configs";
import { Request, Response, NextFunction } from "express";
import { JsonWebTokenError, TokenExpiredError, verify } from "jsonwebtoken";
import { ForbiddenException, OptionalException, UnauthorizedException } from "../exceptions";
import { id } from "zod/v4/locales";
import { StatusCodes } from "http-status-codes";
import { ITokenPayload } from "../interfaces";
import { UsersRepository } from "@/modules/users/users.repository";
import { UserInformationDto } from "@/modules/users/dtos";


class AuthMiddleware {
    constructor(
        private readonly userRepository = new UsersRepository(),
    ) { }

    async verifyToken(req: Request, res: Response, next: NextFunction) {
        next();

        // let accessToken: string | undefined;
        // let user: UserInformationDto;
        // let request;

        // switch (context.getType()) {
        //     case 'http': {
        //         request = context.switchToHttp().getRequest<Response>();
        //         accessToken = request.cookies.accessToken;
        //         break;
        //     }
        // }

        // if (!accessToken) {
        //     throw new UnauthorizedException();
        // }

        // try {
        //     const payload: ITokenPayload = verify(accessToken, {
        //         secret: jwtConfig.secretAccessKey,
        //     });
        //     user = new UserInformationDto(
        //         await this.userRepository.findUserByUserId(payload.userId),
        //     );

        //     const requiredRole: string = this.reflector.getAllAndOverride<RoleUserEnum>(
        //         ROLE_KEY,
        //         [context.getHandler(), context.getClass()],
        //     );

        //     if (requiredRole && (!user.role || requiredRole !== user.role)) {
        //         throw new ForbiddenException();
        //     }

        //     request.user = user;
        // } catch (error) {
        //     if (error instanceof TokenExpiredError) {
        //         throw new OptionalException(StatusCodes.UNAUTHORIZED, error.message);
        //     }
        //     if (error instanceof JsonWebTokenError) {
        //         throw new UnauthorizedException(error.message);
        //     }
        //     throw error;
        // }

        // return true;
    }
}

export default new AuthMiddleware();