import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsCreateManyInputSchema } from '../inputTypeSchemas/projectsCreateManyInputSchema'

export const projectsCreateManyAndReturnArgsSchema: z.ZodType<Prisma.projectsCreateManyAndReturnArgs> = z.object({
  data: z.union([ projectsCreateManyInputSchema, projectsCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default projectsCreateManyAndReturnArgsSchema;
