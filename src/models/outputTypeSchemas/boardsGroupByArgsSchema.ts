import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsWhereInputSchema } from '../inputTypeSchemas/boardsWhereInputSchema'
import { boardsOrderByWithAggregationInputSchema } from '../inputTypeSchemas/boardsOrderByWithAggregationInputSchema'
import { BoardsScalarFieldEnumSchema } from '../inputTypeSchemas/BoardsScalarFieldEnumSchema'
import { boardsScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/boardsScalarWhereWithAggregatesInputSchema'

export const boardsGroupByArgsSchema: z.ZodType<Prisma.boardsGroupByArgs> = z.object({
  where: boardsWhereInputSchema.optional(), 
  orderBy: z.union([ boardsOrderByWithAggregationInputSchema.array(), boardsOrderByWithAggregationInputSchema ]).optional(),
  by: BoardsScalarFieldEnumSchema.array(), 
  having: boardsScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default boardsGroupByArgsSchema;
