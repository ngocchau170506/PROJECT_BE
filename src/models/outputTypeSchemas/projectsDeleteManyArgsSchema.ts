import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsWhereInputSchema } from '../inputTypeSchemas/projectsWhereInputSchema'

export const projectsDeleteManyArgsSchema: z.ZodType<Prisma.projectsDeleteManyArgs> = z.object({
  where: projectsWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export default projectsDeleteManyArgsSchema;
