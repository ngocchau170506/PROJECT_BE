import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';

export const usersCountOutputTypeSelectSchema: z.ZodType<Prisma.usersCountOutputTypeSelect> = z.object({
  tokens: z.boolean().optional(),
  projects: z.boolean().optional(),
}).strict();

export default usersCountOutputTypeSelectSchema;
