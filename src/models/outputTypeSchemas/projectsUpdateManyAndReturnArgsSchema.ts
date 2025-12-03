import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsUpdateManyMutationInputSchema } from '../inputTypeSchemas/projectsUpdateManyMutationInputSchema'
import { projectsUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/projectsUncheckedUpdateManyInputSchema'
import { projectsWhereInputSchema } from '../inputTypeSchemas/projectsWhereInputSchema'

export const projectsUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.projectsUpdateManyAndReturnArgs> = z.object({
  data: z.union([ projectsUpdateManyMutationInputSchema, projectsUncheckedUpdateManyInputSchema ]),
  where: projectsWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export default projectsUpdateManyAndReturnArgsSchema;
