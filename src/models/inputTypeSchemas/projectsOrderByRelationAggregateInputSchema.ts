import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const projectsOrderByRelationAggregateInputSchema: z.ZodType<Prisma.projectsOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default projectsOrderByRelationAggregateInputSchema;
