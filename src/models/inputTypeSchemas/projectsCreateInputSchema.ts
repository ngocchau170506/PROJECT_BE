import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersCreateNestedOneWithoutProjectsInputSchema } from './usersCreateNestedOneWithoutProjectsInputSchema';
import { boardsCreateNestedManyWithoutProjectInputSchema } from './boardsCreateNestedManyWithoutProjectInputSchema';

export const projectsCreateInputSchema: z.ZodType<Prisma.projectsCreateInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  description: z.string().optional().nullable(),
  status: z.string().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
  owner: z.lazy(() => usersCreateNestedOneWithoutProjectsInputSchema).optional(),
  boards: z.lazy(() => boardsCreateNestedManyWithoutProjectInputSchema).optional(),
});

export default projectsCreateInputSchema;
