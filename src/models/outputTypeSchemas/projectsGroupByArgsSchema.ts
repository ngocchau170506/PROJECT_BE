import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsWhereInputSchema } from '../inputTypeSchemas/projectsWhereInputSchema'
import { projectsOrderByWithAggregationInputSchema } from '../inputTypeSchemas/projectsOrderByWithAggregationInputSchema'
import { ProjectsScalarFieldEnumSchema } from '../inputTypeSchemas/ProjectsScalarFieldEnumSchema'
import { projectsScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/projectsScalarWhereWithAggregatesInputSchema'

export const projectsGroupByArgsSchema: z.ZodType<Prisma.projectsGroupByArgs> = z.object({
  where: projectsWhereInputSchema.optional(), 
  orderBy: z.union([ projectsOrderByWithAggregationInputSchema.array(), projectsOrderByWithAggregationInputSchema ]).optional(),
  by: ProjectsScalarFieldEnumSchema.array(), 
  having: projectsScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default projectsGroupByArgsSchema;
