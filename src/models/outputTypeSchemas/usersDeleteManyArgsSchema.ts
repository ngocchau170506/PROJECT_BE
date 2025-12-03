import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { usersWhereInputSchema } from '../inputTypeSchemas/usersWhereInputSchema'

export const usersDeleteManyArgsSchema: z.ZodType<Prisma.usersDeleteManyArgs> = z.object({
  where: usersWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export default usersDeleteManyArgsSchema;
