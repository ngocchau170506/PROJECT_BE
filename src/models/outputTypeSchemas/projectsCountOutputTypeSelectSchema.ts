import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';

export const projectsCountOutputTypeSelectSchema: z.ZodType<Prisma.projectsCountOutputTypeSelect> = z.object({
  boards: z.boolean().optional(),
}).strict();

export default projectsCountOutputTypeSelectSchema;
