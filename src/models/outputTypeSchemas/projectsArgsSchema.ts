import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsSelectSchema } from '../inputTypeSchemas/projectsSelectSchema';
import { projectsIncludeSchema } from '../inputTypeSchemas/projectsIncludeSchema';

export const projectsArgsSchema: z.ZodType<Prisma.projectsDefaultArgs> = z.object({
  select: z.lazy(() => projectsSelectSchema).optional(),
  include: z.lazy(() => projectsIncludeSchema).optional(),
}).strict();

export default projectsArgsSchema;
