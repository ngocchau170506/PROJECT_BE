import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsUpdateManyMutationInputSchema } from '../inputTypeSchemas/boardsUpdateManyMutationInputSchema'
import { boardsUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/boardsUncheckedUpdateManyInputSchema'
import { boardsWhereInputSchema } from '../inputTypeSchemas/boardsWhereInputSchema'

export const boardsUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.boardsUpdateManyAndReturnArgs> = z.object({
  data: z.union([ boardsUpdateManyMutationInputSchema, boardsUncheckedUpdateManyInputSchema ]),
  where: boardsWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export default boardsUpdateManyAndReturnArgsSchema;
