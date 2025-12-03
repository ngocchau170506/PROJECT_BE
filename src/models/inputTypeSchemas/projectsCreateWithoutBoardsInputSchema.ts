import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersCreateNestedOneWithoutProjectsInputSchema } from './usersCreateNestedOneWithoutProjectsInputSchema';

export const projectsCreateWithoutBoardsInputSchema: z.ZodType<Prisma.projectsCreateWithoutBoardsInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  description: z.string().optional().nullable(),
  status: z.string().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
  owner: z.lazy(() => usersCreateNestedOneWithoutProjectsInputSchema).optional(),
});

export default projectsCreateWithoutBoardsInputSchema;
