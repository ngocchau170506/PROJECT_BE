import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsIncludeSchema } from '../inputTypeSchemas/projectsIncludeSchema'
import { projectsWhereInputSchema } from '../inputTypeSchemas/projectsWhereInputSchema'
import { projectsOrderByWithRelationInputSchema } from '../inputTypeSchemas/projectsOrderByWithRelationInputSchema'
import { projectsWhereUniqueInputSchema } from '../inputTypeSchemas/projectsWhereUniqueInputSchema'
import { ProjectsScalarFieldEnumSchema } from '../inputTypeSchemas/ProjectsScalarFieldEnumSchema'
import { usersArgsSchema } from "../outputTypeSchemas/usersArgsSchema"
import { boardsFindManyArgsSchema } from "../outputTypeSchemas/boardsFindManyArgsSchema"
import { ProjectsCountOutputTypeArgsSchema } from "../outputTypeSchemas/ProjectsCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const projectsSelectSchema: z.ZodType<Prisma.projectsSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  status: z.boolean().optional(),
  ownerId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  deletedAt: z.boolean().optional(),
  owner: z.union([z.boolean(),z.lazy(() => usersArgsSchema)]).optional(),
  boards: z.union([z.boolean(),z.lazy(() => boardsFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ProjectsCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const projectsFindFirstOrThrowArgsSchema: z.ZodType<Prisma.projectsFindFirstOrThrowArgs> = z.object({
  select: projectsSelectSchema.optional(),
  include: z.lazy(() => projectsIncludeSchema).optional(),
  where: projectsWhereInputSchema.optional(), 
  orderBy: z.union([ projectsOrderByWithRelationInputSchema.array(), projectsOrderByWithRelationInputSchema ]).optional(),
  cursor: projectsWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ProjectsScalarFieldEnumSchema, ProjectsScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default projectsFindFirstOrThrowArgsSchema;
