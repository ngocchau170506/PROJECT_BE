import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsWhereInputSchema } from '../inputTypeSchemas/projectsWhereInputSchema'
import { projectsOrderByWithRelationInputSchema } from '../inputTypeSchemas/projectsOrderByWithRelationInputSchema'
import { projectsWhereUniqueInputSchema } from '../inputTypeSchemas/projectsWhereUniqueInputSchema'

export const projectsAggregateArgsSchema: z.ZodType<Prisma.projectsAggregateArgs> = z.object({
  where: projectsWhereInputSchema.optional(), 
  orderBy: z.union([ projectsOrderByWithRelationInputSchema.array(), projectsOrderByWithRelationInputSchema ]).optional(),
  cursor: projectsWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default projectsAggregateArgsSchema;
