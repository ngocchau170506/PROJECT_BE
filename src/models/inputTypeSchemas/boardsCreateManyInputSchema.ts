import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';

export const boardsCreateManyInputSchema: z.ZodType<Prisma.boardsCreateManyInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  projectId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
});

export default boardsCreateManyInputSchema;
