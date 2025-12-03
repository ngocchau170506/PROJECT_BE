import { UserStatusEnum } from '@prisma/client';
import { z } from 'zod';

import { users } from '@/models';

export class GetUserResponseDto {
	id: string;
	email: string;
	name: string | null | undefined;
	avatar: string | null | undefined;
	updatedAt: Date | null | undefined;
	deletedAt: Date | null | undefined;
	status: UserStatusEnum;

	// Accept Partial<users> so we can construct from DTOs or full user objects
	constructor(userInformation: Partial<users> | any) {
		this.id = userInformation?.id ?? userInformation?.userId ?? '';
		this.email = userInformation?.email ?? '';
		this.name = userInformation?.name ?? null;
		this.avatar = userInformation?.avatar ?? null;
		this.updatedAt = userInformation?.updatedAt ?? null;
		this.deletedAt = userInformation?.deletedAt ?? null;
		this.status = (userInformation?.status as UserStatusEnum) ?? UserStatusEnum.active;
	}
}

export const getUserResponseDtoSchema = z.object({
	id: z.string().uuid(),
	email: z.string().email(),
	name: z.string().nullable(),
	avatar: z.string().nullable(),
	updatedAt: z.date().nullable(),
	deletedAt: z.date().nullable(),
	status: z.nativeEnum(UserStatusEnum),
});
