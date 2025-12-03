import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsUncheckedCreateNestedManyWithoutProjectInputSchema } from './boardsUncheckedCreateNestedManyWithoutProjectInputSchema';

export const projectsUncheckedCreateInputSchema: z.ZodType<Prisma.projectsUncheckedCreateInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  description: z.string().optional().nullable(),
  status: z.string().optional(),
  ownerId: z.string().optional().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
  boards: z.lazy(() => boardsUncheckedCreateNestedManyWithoutProjectInputSchema).optional(),
});

export default projectsUncheckedCreateInputSchema;
