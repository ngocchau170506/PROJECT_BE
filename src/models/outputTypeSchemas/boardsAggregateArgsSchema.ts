import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsWhereInputSchema } from '../inputTypeSchemas/boardsWhereInputSchema'
import { boardsOrderByWithRelationInputSchema } from '../inputTypeSchemas/boardsOrderByWithRelationInputSchema'
import { boardsWhereUniqueInputSchema } from '../inputTypeSchemas/boardsWhereUniqueInputSchema'

export const boardsAggregateArgsSchema: z.ZodType<Prisma.boardsAggregateArgs> = z.object({
  where: boardsWhereInputSchema.optional(), 
  orderBy: z.union([ boardsOrderByWithRelationInputSchema.array(), boardsOrderByWithRelationInputSchema ]).optional(),
  cursor: boardsWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default boardsAggregateArgsSchema;
