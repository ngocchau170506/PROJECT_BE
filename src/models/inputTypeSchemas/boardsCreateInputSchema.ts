import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsCreateNestedOneWithoutBoardsInputSchema } from './projectsCreateNestedOneWithoutBoardsInputSchema';

export const boardsCreateInputSchema: z.ZodType<Prisma.boardsCreateInput> = z.strictObject({
  id: z.uuid().optional(),
  name: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().optional().nullable(),
  project: z.lazy(() => projectsCreateNestedOneWithoutBoardsInputSchema),
});

export default boardsCreateInputSchema;
