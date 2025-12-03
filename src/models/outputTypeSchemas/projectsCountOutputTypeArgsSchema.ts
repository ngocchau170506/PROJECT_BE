import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsCountOutputTypeSelectSchema } from './projectsCountOutputTypeSelectSchema';

export const projectsCountOutputTypeArgsSchema: z.ZodType<Prisma.projectsCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => projectsCountOutputTypeSelectSchema).nullish(),
}).strict();

export default projectsCountOutputTypeSelectSchema;
