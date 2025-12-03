import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsWhereInputSchema } from '../inputTypeSchemas/boardsWhereInputSchema'

export const boardsDeleteManyArgsSchema: z.ZodType<Prisma.boardsDeleteManyArgs> = z.object({
  where: boardsWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export default boardsDeleteManyArgsSchema;
