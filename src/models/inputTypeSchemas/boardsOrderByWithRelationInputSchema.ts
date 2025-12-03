import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { projectsOrderByWithRelationInputSchema } from './projectsOrderByWithRelationInputSchema';

export const boardsOrderByWithRelationInputSchema: z.ZodType<Prisma.boardsOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  projectId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  deletedAt: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  project: z.lazy(() => projectsOrderByWithRelationInputSchema).optional(),
});

export default boardsOrderByWithRelationInputSchema;
