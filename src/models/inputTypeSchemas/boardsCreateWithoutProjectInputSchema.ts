import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';

export const boardsCreateWithoutProjectInputSchema: z.ZodType<Prisma.boardsCreateWithoutProjectInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
});

export default boardsCreateWithoutProjectInputSchema;
