import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsUpdateManyMutationInputSchema } from '../inputTypeSchemas/boardsUpdateManyMutationInputSchema'
import { boardsUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/boardsUncheckedUpdateManyInputSchema'
import { boardsWhereInputSchema } from '../inputTypeSchemas/boardsWhereInputSchema'

export const boardsUpdateManyArgsSchema: z.ZodType<Prisma.boardsUpdateManyArgs> = z.object({
  data: z.union([ boardsUpdateManyMutationInputSchema, boardsUncheckedUpdateManyInputSchema ]),
  where: boardsWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export default boardsUpdateManyArgsSchema;
