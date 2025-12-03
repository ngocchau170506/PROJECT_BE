import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsIncludeSchema } from '../inputTypeSchemas/boardsIncludeSchema'
import { boardsWhereInputSchema } from '../inputTypeSchemas/boardsWhereInputSchema'
import { boardsOrderByWithRelationInputSchema } from '../inputTypeSchemas/boardsOrderByWithRelationInputSchema'
import { boardsWhereUniqueInputSchema } from '../inputTypeSchemas/boardsWhereUniqueInputSchema'
import { BoardsScalarFieldEnumSchema } from '../inputTypeSchemas/BoardsScalarFieldEnumSchema'
import { projectsArgsSchema } from "../outputTypeSchemas/projectsArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const boardsSelectSchema: z.ZodType<Prisma.boardsSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  projectId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  deletedAt: z.boolean().optional(),
  project: z.union([z.boolean(),z.lazy(() => projectsArgsSchema)]).optional(),
}).strict()

export const boardsFindFirstOrThrowArgsSchema: z.ZodType<Prisma.boardsFindFirstOrThrowArgs> = z.object({
  select: boardsSelectSchema.optional(),
  include: z.lazy(() => boardsIncludeSchema).optional(),
  where: boardsWhereInputSchema.optional(), 
  orderBy: z.union([ boardsOrderByWithRelationInputSchema.array(), boardsOrderByWithRelationInputSchema ]).optional(),
  cursor: boardsWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ BoardsScalarFieldEnumSchema, BoardsScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default boardsFindFirstOrThrowArgsSchema;
