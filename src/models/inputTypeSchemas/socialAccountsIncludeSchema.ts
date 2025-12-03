import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { usersArgsSchema } from "../outputTypeSchemas/usersArgsSchema"

export const socialAccountsIncludeSchema: z.ZodType<Prisma.socialAccountsInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => usersArgsSchema)]).optional(),
}).strict();

export default socialAccountsIncludeSchema;
