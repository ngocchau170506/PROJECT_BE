import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const boardsOrderByRelationAggregateInputSchema: z.ZodType<Prisma.boardsOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default boardsOrderByRelationAggregateInputSchema;
