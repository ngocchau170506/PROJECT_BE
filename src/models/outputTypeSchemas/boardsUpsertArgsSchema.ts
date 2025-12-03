import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsIncludeSchema } from '../inputTypeSchemas/boardsIncludeSchema'
import { boardsWhereUniqueInputSchema } from '../inputTypeSchemas/boardsWhereUniqueInputSchema'
import { boardsCreateInputSchema } from '../inputTypeSchemas/boardsCreateInputSchema'
import { boardsUncheckedCreateInputSchema } from '../inputTypeSchemas/boardsUncheckedCreateInputSchema'
import { boardsUpdateInputSchema } from '../inputTypeSchemas/boardsUpdateInputSchema'
import { boardsUncheckedUpdateInputSchema } from '../inputTypeSchemas/boardsUncheckedUpdateInputSchema'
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

export const boardsUpsertArgsSchema: z.ZodType<Prisma.boardsUpsertArgs> = z.object({
  select: boardsSelectSchema.optional(),
  include: z.lazy(() => boardsIncludeSchema).optional(),
  where: boardsWhereUniqueInputSchema, 
  create: z.union([ boardsCreateInputSchema, boardsUncheckedCreateInputSchema ]),
  update: z.union([ boardsUpdateInputSchema, boardsUncheckedUpdateInputSchema ]),
}).strict();

export default boardsUpsertArgsSchema;
