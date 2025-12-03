import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';

export const boardsUncheckedCreateInputSchema: z.ZodType<Prisma.boardsUncheckedCreateInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  projectId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
});

export default boardsUncheckedCreateInputSchema;
